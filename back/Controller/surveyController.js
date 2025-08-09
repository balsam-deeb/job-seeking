import Survey from "../Models/SurveyModel.js";
import SurveyResponse from "../Models/SurveyResponseModel.js";
import User from "../Models/UserModel.js";

// إنشاء استبيان جديد (للـ employer)
export const createSurvey = async (req, res) => {
  try {
    const { title, description, questions, expiresAt, targetSeekers, price, fillDuration } = req.body;

    // التحقق من صحة البيانات
    if (!title || !description || !questions || questions.length === 0 || price === undefined || fillDuration === undefined) {
      return res.status(400).json({
        message: "Title, description, questions, price, and fillDuration are required",
      });
    }

    if (typeof price !== 'number' || price < 0) {
      return res.status(400).json({
        message: "Price must be a positive number",
      });
    }
    if (typeof fillDuration !== 'number' || fillDuration <= 0) {
      return res.status(400).json({
        message: "fillDuration must be a positive number (minutes)",
      });
    }

    // التحقق من صحة الأسئلة
    for (let i = 0; i < questions.length; i++) {
      const question = questions[i];
      if (!question.question || !question.type || question.order === undefined) {
        return res.status(400).json({
          message: `Question ${i + 1} is missing required fields`,
        });
      }

      // التحقق من أن الأسئلة من نوع radio أو checkbox تحتوي على خيارات
      if (
        (question.type === "radio" || question.type === "checkbox") &&
        (!question.options || question.options.length === 0)
      ) {
        return res.status(400).json({
          message: `Question ${i + 1} of type ${question.type} must have options`,
        });
      }
    }

    const survey = new Survey({
      title,
      description,
      employer: req.user._id,
      questions,
      expiresAt,
      targetSeekers: targetSeekers || [],
      price,
      fillDuration,
    });

    await survey.save();

    res.status(201).json({
      message: "Survey created successfully",
      survey,
    });
  } catch (error) {
    console.error("Error creating survey:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

// الحصول على جميع الاستبيانات للـ employer
export const getEmployerSurveys = async (req, res) => {
  try {
    const surveys = await Survey.find({ employer: req.user._id })
      .populate("employer", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      surveys,
    });
  } catch (error) {
    console.error("Error fetching employer surveys:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

// الحصول على الاستبيانات المتاحة للـ seeker
export const getAvailableSurveys = async (req, res) => {
  try {
    const user = req.user;
    const userJobCategories = user.jobProfile?.jobCategories || [];

    // البحث عن الاستبيانات النشطة التي تناسب فئات عمل المستخدم
    const surveys = await Survey.find({
      isActive: true,
      $or: [
        { targetSeekers: { $in: userJobCategories } },
        { targetSeekers: { $size: 0 } }, // استبيانات عامة
      ],
      $or: [
        { expiresAt: { $gt: new Date() } },
        { expiresAt: null },
      ],
    })
      .populate("employer", "name")
      .sort({ createdAt: -1 });

    // التحقق من الاستبيانات التي أجاب عليها المستخدم
    const userResponses = await SurveyResponse.find({
      seeker: user._id,
    }).select("survey");

    const respondedSurveyIds = userResponses.map((response) =>
      response.survey.toString()
    );

    // إضافة معلومات عن الاستجابة
    const surveysWithResponseInfo = surveys.map((survey) => ({
      ...survey.toObject(),
      hasResponded: respondedSurveyIds.includes(survey._id.toString()),
    }));

    res.status(200).json({
      surveys: surveysWithResponseInfo,
    });
  } catch (error) {
    console.error("Error fetching available surveys:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

// الحصول على استبيان واحد مع أسئلته
export const getSurveyById = async (req, res) => {
  try {
    const { surveyId } = req.params;

    const survey = await Survey.findById(surveyId)
      .populate("employer", "name email");

    if (!survey) {
      return res.status(404).json({
        message: "Survey not found",
      });
    }

    // التحقق من أن الاستبيان نشط
    if (!survey.isActive) {
      return res.status(400).json({
        message: "Survey is not active",
      });
    }

    // التحقق من تاريخ انتهاء الصلاحية
    if (survey.expiresAt && survey.expiresAt < new Date()) {
      return res.status(400).json({
        message: "Survey has expired",
      });
    }

    res.status(200).json({
      survey,
    });
  } catch (error) {
    console.error("Error fetching survey:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

// إرسال إجابة على استبيان
export const submitSurveyResponse = async (req, res) => {
  try {
    const { surveyId } = req.params;
    const { answers } = req.body;

    // التحقق من وجود الاستبيان
    const survey = await Survey.findById(surveyId);
    if (!survey) {
      return res.status(404).json({
        message: "Survey not found",
      });
    }

    // التحقق من أن الاستبيان نشط
    if (!survey.isActive) {
      return res.status(400).json({
        message: "Survey is not active",
      });
    }

    // التحقق من تاريخ انتهاء الصلاحية
    if (survey.expiresAt && survey.expiresAt < new Date()) {
      return res.status(400).json({
        message: "Survey has expired",
      });
    }

    // التحقق من أن المستخدم لم يسبق له الإجابة على هذا الاستبيان
    const existingResponse = await SurveyResponse.findOne({
      survey: surveyId,
      seeker: req.user._id,
    });

    if (existingResponse) {
      return res.status(400).json({
        message: "You have already responded to this survey",
      });
    }

    // التحقق من صحة الإجابات
    if (!answers || answers.length === 0) {
      return res.status(400).json({
        message: "Answers are required",
      });
    }

    // التحقق من أن جميع الأسئلة المطلوبة تمت الإجابة عليها
    const requiredQuestions = survey.questions.filter((q) => q.required);
    const answeredQuestionIds = answers.map((a) => a.questionId.toString());

    for (const question of requiredQuestions) {
      if (!answeredQuestionIds.includes(question._id.toString())) {
        return res.status(400).json({
          message: `Required question "${question.question}" was not answered`,
        });
      }
    }

    // معالجة الإجابات
    const processedAnswers = answers.map((answer) => {
      const question = survey.questions.find(
        (q) => q._id.toString() === answer.questionId
      );

      if (!question) {
        throw new Error(`Question not found: ${answer.questionId}`);
      }

      let processedAnswer = {
        questionId: answer.questionId,
        question: question.question,
        type: question.type,
        answer: {},
      };

      switch (question.type) {
        case "text":
          if (typeof answer.answer !== "string") {
            throw new Error(`Invalid answer type for text question`);
          }
          processedAnswer.answer.text = answer.answer;
          break;

        case "number":
          if (typeof answer.answer !== "number") {
            throw new Error(`Invalid answer type for number question`);
          }
          processedAnswer.answer.number = answer.answer;
          break;

        case "radio":
          if (!question.options.includes(answer.answer)) {
            throw new Error(`Invalid option for radio question`);
          }
          processedAnswer.answer.selectedOption = answer.answer;
          break;

        case "checkbox":
          if (!Array.isArray(answer.answer)) {
            throw new Error(`Invalid answer type for checkbox question`);
          }
          // التحقق من أن جميع الخيارات المحددة صحيحة
          for (const option of answer.answer) {
            if (!question.options.includes(option)) {
              throw new Error(`Invalid option for checkbox question: ${option}`);
            }
          }
          processedAnswer.answer.selectedOptions = answer.answer;
          break;

        default:
          throw new Error(`Unknown question type: ${question.type}`);
      }

      return processedAnswer;
    });

    // حفظ الإجابة
    const surveyResponse = new SurveyResponse({
      survey: surveyId,
      seeker: req.user._id,
      answers: processedAnswers,
    });

    await surveyResponse.save();

    // إضافة نقاط للمستخدم (اختياري)
    if (req.user.points !== undefined) {
      await User.findByIdAndUpdate(req.user._id, {
        $inc: { points: 2 }, // إضافة نقطتين لكل استبيان
      });
    }

    res.status(201).json({
      message: "Survey response submitted successfully",
      response: surveyResponse,
    });
  } catch (error) {
    console.error("Error submitting survey response:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

// الحصول على إحصائيات الاستبيان (للـ employer)
export const getSurveyStatistics = async (req, res) => {
  try {
    const { surveyId } = req.params;

    // التحقق من أن الاستبيان يخص الـ employer الحالي
    const survey = await Survey.findOne({
      _id: surveyId,
      employer: req.user._id,
    });

    if (!survey) {
      return res.status(404).json({
        message: "Survey not found or access denied",
      });
    }

    // الحصول على جميع الإجابات
    const responses = await SurveyResponse.find({ survey: surveyId })
      .populate("seeker", "name email jobProfile");

    // حساب الإحصائيات
    const statistics = {
      totalResponses: responses.length,
      questions: survey.questions.map((question) => {
        const questionResponses = responses.map((response) => {
          const answer = response.answers.find(
            (a) => a.questionId.toString() === question._id.toString()
          );
          return answer;
        }).filter(Boolean);

        let questionStats = {
          question: question.question,
          type: question.type,
          totalAnswers: questionResponses.length,
        };

        switch (question.type) {
          case "text":
            questionStats.textAnswers = questionResponses.map((r) => r.answer.text);
            break;

          case "number":
            const numbers = questionResponses.map((r) => r.answer.number);
            questionStats.average = numbers.reduce((a, b) => a + b, 0) / numbers.length;
            questionStats.min = Math.min(...numbers);
            questionStats.max = Math.max(...numbers);
            questionStats.allNumbers = numbers;
            break;

          case "radio":
            const radioCounts = {};
            questionResponses.forEach((r) => {
              const option = r.answer.selectedOption;
              radioCounts[option] = (radioCounts[option] || 0) + 1;
            });
            questionStats.options = radioCounts;
            break;

          case "checkbox":
            const checkboxCounts = {};
            questionResponses.forEach((r) => {
              r.answer.selectedOptions.forEach((option) => {
                checkboxCounts[option] = (checkboxCounts[option] || 0) + 1;
              });
            });
            questionStats.options = checkboxCounts;
            break;
        }

        return questionStats;
      }),
    };

    res.status(200).json({
      survey: {
        _id: survey._id,
        title: survey.title,
        description: survey.description,
        createdAt: survey.createdAt,
      },
      statistics,
    });
  } catch (error) {
    console.error("Error fetching survey statistics:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

// الحصول على جميع إحصائيات الاستبيانات (للـ admin)
export const getAllSurveysStatistics = async (req, res) => {
  try {
    const surveys = await Survey.find()
      .populate("employer", "name email")
      .sort({ createdAt: -1 });

    const statistics = await Promise.all(
      surveys.map(async (survey) => {
        const responseCount = await SurveyResponse.countDocuments({
          survey: survey._id,
        });

        return {
          _id: survey._id,
          title: survey.title,
          description: survey.description,
          employer: survey.employer,
          isActive: survey.isActive,
          expiresAt: survey.expiresAt,
          createdAt: survey.createdAt,
          totalResponses: responseCount,
        };
      })
    );

    res.status(200).json({
      statistics,
    });
  } catch (error) {
    console.error("Error fetching all surveys statistics:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

// تحديث حالة الاستبيان (تفعيل/إلغاء تفعيل)
export const updateSurveyStatus = async (req, res) => {
  try {
    const { surveyId } = req.params;
    const { isActive } = req.body;

    const survey = await Survey.findOneAndUpdate(
      {
        _id: surveyId,
        employer: req.user._id,
      },
      { isActive },
      { new: true }
    );

    if (!survey) {
      return res.status(404).json({
        message: "Survey not found or access denied",
      });
    }

    res.status(200).json({
      message: "Survey status updated successfully",
      survey,
    });
  } catch (error) {
    console.error("Error updating survey status:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

// حذف استبيان
export const deleteSurvey = async (req, res) => {
  try {
    const { surveyId } = req.params;

    const survey = await Survey.findOneAndDelete({
      _id: surveyId,
      employer: req.user._id,
    });

    if (!survey) {
      return res.status(404).json({
        message: "Survey not found or access denied",
      });
    }

    // حذف جميع الإجابات المرتبطة بالاستبيان
    await SurveyResponse.deleteMany({ survey: surveyId });

    res.status(200).json({
      message: "Survey deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting survey:", error);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
}; 
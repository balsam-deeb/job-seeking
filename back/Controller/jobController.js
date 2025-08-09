import Job from "../Models/JopModel.js";
import User from "../Models/UserModel.js";

// Create new job
export const createJob = async (req, res) => {
  try {
    console.log("the approved " + req.user.approved);
    
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }
    const employerId = req.user._id;
    if (req.user.approved !== true) {
      return res.status(400).json({
        success: false,
        message: "You should be approved",
      });
    }
    const {
      title,
      description,
      category,
      workType,
      shift,
      date,
      salary,
      location,
      requirement,
      responsibility,
      duration,
    } = req.body;

    const newJob = new Job({
      title,
      description,
      category,
      workType,
      shift,
      date,
      salary,
      location,
      requirement,
      responsibility,
      duration,
      employerId,
    });

    const savedJob = await newJob.save();
    res.status(201).json({
      success: true,
      message: "Job created successfully",
      data: savedJob,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating job",
      error: error.message,
    });
  }
};

// Get all jobs
// export const getAllJobs = async (req, res) => {
//   try {
//     const { category, workType, shift, page = 1, limit = 10 } = req.query;
    
//     let query = {};
    
//     // Apply filters
//     if (category) query.category = category;
//     if (workType) query.workType = workType;
//     if (shift) query.shift = shift;

//     const jobs = await Job.find(query)
//       .populate("employerId", "name email phone")
//       .limit(limit * 1)
//       .skip((page - 1) * limit)
//       .sort({ createdAt: -1 });

//     const total = await Job.countDocuments(query);

//     return res.status(200).json({
//       success: true,
//       data: jobs,
//       totalPages: Math.ceil(total / limit),
//       currentPage: page,
//       totalJobs: total,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Error fetching jobs",
//       error: error.message,
//     });
//   }
// };
export const getAllJobs = async (req, res) => {
  try {
    const { category, workType, shift, page = 1, limit = 10 } = req.query;

    let query = {};

    // Apply filters
    if (category) query.category = category;
    if (workType) query.workType = workType;
    if (shift) query.shift = shift;

    const jobs = await Job.find(query)
      .populate({
        path: "employerId",
        match: { approved: true }, // تأكد من أن صاحب العمل معتمد
        select: "name email phone",
      })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    // تصفية الوظائف التي ليس لديها صاحب عمل معتمد
    const filteredJobs = jobs.filter((job) => job.employerId);

    const total = filteredJobs.length; // حساب إجمالي الوظائف المعتمدة

    return res.status(200).json({
      success: true,
      data: filteredJobs,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      totalJobs: total,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching jobs",
      error: error.message,
    });
  }
};


// Get job by ID
export const getJobById = async (req, res) => {
  try {
    const { id } = req.params;
    const job = await Job.findById(id).populate("employerId", "name email phone");

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching job",
      error: error.message,
    });
  }
};

// Update job
export const updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    // Ensure requirement and responsibility are updated if provided
    if (req.body.requirement !== undefined) updateData.requirement = req.body.requirement;
    if (req.body.responsibility !== undefined) updateData.responsibility = req.body.responsibility;
    if (req.body.duration !== undefined) updateData.duration = req.body.duration;

    const job = await Job.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    ).populate("employerId", "name email phone");

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      data: job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating job",
      error: error.message,
    });
  }
};

// Delete job
export const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;
    const job = await Job.findByIdAndDelete(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting job",
      error: error.message,
    });
  }
};

// Apply for job
export const applyForJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const userId = req.user._id;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    // Check if already applied
    const alreadyApplied = job.applicants.find(
      (applicant) => applicant.userId.toString() === userId.toString()
    );

    if (alreadyApplied) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this job",
      });
    }

    // Add applicant to job
    job.applicants.push({
      userId,
      status: "pending",
    });

    await job.save();

    // Add 2 points to user for applying
    const user = await User.findById(userId);
    if (user && user.role === 'seeker') {
      user.points += 2;
      await user.save();
    }

    res.status(200).json({
      success: true,
      message: "Application submitted successfully",
      pointsEarned: 2,
      totalPoints: user ? user.points : 0
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error applying for job",
      error: error.message,
    });
  }
};

// Update applicant status
export const updateApplicantStatus = async (req, res) => {
  try {
    const { jobId, userId } = req.params;
    const { status } = req.body;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const applicant = job.applicants.find(
      (app) => app.userId.toString() === userId
    );

    if (!applicant) {
      return res.status(404).json({
        success: false,
        message: "Applicant not found",
      });
    }

    const previousStatus = applicant.status;
    applicant.status = status;
    await job.save();

    // Add 5 points if status changed to 'accepted'
    let pointsEarned = 0;
    if (status === 'accepted' && previousStatus !== 'accepted') {
      const user = await User.findById(userId);
      if (user && user.role === 'seeker') {
        user.points += 5;
        await user.save();
        pointsEarned = 5;
      }
    }

    res.status(200).json({
      success: true,
      message: "Applicant status updated successfully",
      pointsEarned: pointsEarned,
      totalPoints: pointsEarned > 0 ? (await User.findById(userId))?.points : 0
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating applicant status",
      error: error.message,
    });
  }
};

// Search jobs by location
export const searchJobsByLocation = async (req, res) => {
  try {
    const { longitude, latitude, maxDistance = 10000 } = req.query;

    if (!longitude || !latitude) {
      return res.status(400).json({
        success: false,
        message: "Longitude and latitude are required",
      });
    }

    const jobs = await Job.find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [parseFloat(longitude), parseFloat(latitude)],
          },
          $maxDistance: parseInt(maxDistance),
        },
      },
    }).populate("employerId", "name email phone");

    res.status(200).json({
      success: true,
      data: jobs,
      count: jobs.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error searching jobs by location",
      error: error.message,
    });
  }
};

// Get employer jobs
export const getEmployerJobs = async (req, res) => {
  try {
    const  employerId  = req.user._id;
    const { page = 1, limit = 10 } = req.query;

    const jobs = await Job.find({ employerId })
      .populate("employerId", "name email phone")
      .populate("applicants.userId", "name email phone")
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Job.countDocuments({ employerId });

    res.status(200).json({
      success: true,
      data: jobs,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      totalJobs: total,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching employer jobs",
      error: error.message,
    });
  }
};

export const getEmployerJobsFAdmin = async (req, res) => {
  try {
    const { employerId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const jobs = await Job.find({ employerId })
      .populate("employerId", "name email phone")
      .populate("applicants.userId", "name email phone")
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Job.countDocuments({ employerId });

    res.status(200).json({
      success: true,
      data: jobs,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      totalJobs: total,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching employer jobs",
      error: error.message,
    });
  }
};

// Get job applicants with detailed information
export const getJobApplicants = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { status } = req.query;

    const job = await Job.findById(jobId)
      .populate("applicants.userId", "name email phone")
      .populate("employerId", "name email phone");

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    let applicants = job.applicants;

    // Filter by status if provided
    if (status) {
      applicants = applicants.filter(applicant => applicant.status === status);
    }

    res.status(200).json({
      success: true,
      data: {
        job: {
          _id: job._id,
          title: job.title,
          category: job.category,
          employerId: job.employerId
        },
        applicants: applicants,
        totalApplicants: job.applicants.length,
        filteredApplicants: applicants.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching job applicants",
      error: error.message,
    });
  }
};

// Get applicant statistics for a job
export const getJobApplicantStats = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const stats = {
      total: job.applicants.length,
      pending: job.applicants.filter(app => app.status === 'pending').length,
      accepted: job.applicants.filter(app => app.status === 'accepted').length,
      rejected: job.applicants.filter(app => app.status === 'rejected').length,
      completed: job.applicants.filter(app => app.status === 'completed').length
    };

    res.status(200).json({
      success: true,
      data: {
        jobId: job._id,
        jobTitle: job.title,
        stats: stats
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching applicant statistics",
      error: error.message,
    });
  }
};

// Get personalized jobs for user based on their job categories
export const getPersonalizedJobs = async (req, res) => {
  try {
    // const { userId } = req.params;
    const userId = req.user._id;
    const { 
      page = 1, 
      limit = 10, 
      includeLocation = false,
      shift,
      date,
      workType
    } = req.query;

    // Get user with their job categories
    const user = await User.findById(userId).select('jobProfile location');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Check if user has job categories
    if (!user.jobProfile || !user.jobProfile.jobCategories || user.jobProfile.jobCategories.length === 0) {
      return res.status(400).json({
        success: false,
        message: "User has no job categories defined",
      });
    }

    let query = {
      category: { $in: user.jobProfile.jobCategories }
    };

    // Apply additional filters
    if (shift) {
      query.shift = shift;
    }

    if (workType) {
      query.workType = workType;
    }

    if (date) {
      // Convert date string to Date object and create date range for the specific date
      const targetDate = new Date(date);
      const startOfDay = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
      const endOfDay = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate() + 1);
      
      query.date = {
        $gte: startOfDay,
        $lt: endOfDay
      };
    }

    let jobs;

    // If location-based search is requested and user has location
    if (includeLocation === 'true' && user.location && user.location.coordinates) {
      const [longitude, latitude] = user.location.coordinates;
      
      jobs = await Job.find({
        ...query,
        location: {
          $near: {
            $geometry: {
              type: "Point",
              coordinates: [longitude, latitude],
            },
            $maxDistance: 10000, // 10km radius
          },
        },
      })
        .populate("employerId", "name email phone")
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });
    } else {
      // Regular search without location
      jobs = await Job.find(query)
        .populate("employerId", "name email phone")
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 });
    }

    const total = await Job.countDocuments(query);

    res.status(200).json({
      success: true,
      data: {
        user: {
          _id: user._id,
          jobCategories: user.jobProfile.jobCategories,
          hasLocation: !!user.location?.coordinates
        },
        jobs: jobs,
        totalPages: Math.ceil(total / limit),
        currentPage: page,
        totalJobs: total,
        matchedCategories: user.jobProfile.jobCategories,
        appliedFilters: {
          shift: shift || null,
          date: date || null,
          workType: workType || null,
          includeLocation: includeLocation === 'true'
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching personalized jobs",
      error: error.message,
    });
  }
};

// // Get recommended jobs for user (with scoring based on categories and location)
// export const getRecommendedJobs = async (req, res) => {
//   try {
//     const { userId } = req.params;
//     const { page = 1, limit = 10 } = req.query;

//     // Get user with their job categories and location
//     const user = await User.findById(userId).select('jobProfile location');

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found",
//       });
//     }

//     // Check if user has job categories
//     if (!user.jobProfile || !user.jobProfile.jobCategories || user.jobProfile.jobCategories.length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "User has no job categories defined",
//       });
//     }

//     // Get all jobs that match user's categories
//     const matchingJobs = await Job.find({
//       category: { $in: user.jobProfile.jobCategories }
//     }).populate("employerId", "name email phone");

//     // Score and sort jobs based on user preferences
//     const scoredJobs = matchingJobs.map(job => {
//       let score = 0;
      
//       // Base score for category match
//       score += 10;
      
//       // Bonus for exact category match
//       if (user.jobProfile.jobCategories.includes(job.category)) {
//         score += 5;
//       }
      
//       // Location-based scoring if user has location
//       if (user.location && user.location.coordinates && job.location && job.location.coordinates) {
//         const [userLng, userLat] = user.location.coordinates;
//         const [jobLng, jobLat] = job.location.coordinates;
        
//         // Calculate distance (simple calculation)
//         const distance = Math.sqrt(
//           Math.pow(userLng - jobLng, 2) + Math.pow(userLat - jobLat, 2)
//         );
        
//         // Higher score for closer jobs
//         if (distance < 0.01) score += 15; // Very close
//         else if (distance < 0.05) score += 10; // Close
//         else if (distance < 0.1) score += 5; // Moderate distance
//       }
      
//       // Bonus for recent jobs
//       const daysSinceCreated = (Date.now() - new Date(job.createdAt).getTime()) / (1000 * 60 * 60 * 24);
//       if (daysSinceCreated < 1) score += 3; // Posted today
//       else if (daysSinceCreated < 7) score += 2; // Posted this week
//       else if (daysSinceCreated < 30) score += 1; // Posted this month
      
//       return {
//         ...job.toObject(),
//         score: score
//       };
//     });

//     // Sort by score (highest first)
//     scoredJobs.sort((a, b) => b.score - a.score);

//     // Apply pagination
//     const startIndex = (page - 1) * limit;
//     const endIndex = startIndex + limit;
//     const paginatedJobs = scoredJobs.slice(startIndex, endIndex);

//     res.status(200).json({
//       success: true,
//       data: {
//         user: {
//           _id: user._id,
//           jobCategories: user.jobProfile.jobCategories,
//           hasLocation: !!user.location?.coordinates
//         },
//         jobs: paginatedJobs,
//         totalPages: Math.ceil(scoredJobs.length / limit),
//         currentPage: page,
//         totalJobs: scoredJobs.length,
//         matchedCategories: user.jobProfile.jobCategories
//       }
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Error fetching recommended jobs",
//       error: error.message,
//     });
//   }
// }; 

// Get user points
export const getUserPoints = async (req, res) => {
  try {
    // const { userId } = req.params;
    const userId = req.user._id;

    const user = await User.findById(userId).select('name points role');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Only seekers have points system
    if (user.role !== 'seeker') {
      return res.status(400).json({
        success: false,
        message: "Points system is only available for job seekers",
      });
    }

    res.status(200).json({
      success: true,
      data: {
        userId: user._id,
        name: user.name,
        points: user.points,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching user points",
      error: error.message,
    });
  }
};

// Get points leaderboard (top users by points)
export const getPointsLeaderboard = async (req, res) => {
  try {
    const { limit = 10 } = req.query;

    const users = await User.find({ 
      role: 'seeker',
      points: { $gt: 0 }
    })
      .select('name points')
      .sort({ points: -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      data: {
        leaderboard: users,
        totalUsers: users.length
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching leaderboard",
      error: error.message,
    });
  }
};


// الوظائف يلي هو ناهيها
export const getCompletedJobs = async (req, res) => {
  const userId = req.user._id;

  try {
    const completedJobs = await Job.find({
      'applicants.userId': userId,
      'applicants.status': 'completed',
    }).populate('employerId', 'name') 
      .populate('applicants.userId', 'name'); 

    if (completedJobs.length === 0) {
      return res.status(404).json({ message: 'No completed jobs found for this user.' });
    }

    return res.status(200).json(completedJobs);
  } catch (error) {
    console.error("Error fetching completed jobs:", error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};


// الوظائف يلي مقدم عليها
export const getAppliedJobs = async (req, res) => {
  const userId = req.user._id;

  try {
    const appliedJobs = await Job.find({
      'applicants.userId': userId,
    }).populate('employerId', 'name')
      .populate('applicants.userId', 'name'); 

    if (appliedJobs.length === 0) {
      return res.status(404).json({ message: 'No jobs found for this user.' });
    }

    return res.status(200).json(appliedJobs);
  } catch (error) {
    console.error("Error fetching applied jobs:", error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};



// حذف طلب على وظيفة و لكن إذا كان pending

export const withdrawApplication = async (req, res) => {
  const { jobId } = req.params;
  const userId = req.user._id;

  try {
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({ message: "Job not found." });
    }

    const applicantIndex = job.applicants.findIndex(
      (applicant) => applicant.userId.toString() === userId.toString()
    );

    if (applicantIndex === -1) {
      return res.status(404).json({ message: "Application not found." });
    }

    if (job.applicants[applicantIndex].status !== "pending") {
      return res
        .status(400)
        .json({
          message: "Cannot withdraw application, status is not pending.",
        });
    }

    job.applicants.splice(applicantIndex, 1);

    await job.save();

    return res
      .status(200)
      .json({ message: "Application withdrawn successfully." });
  } catch (error) {
    console.error("Error withdrawing application:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


//تقيم عمل الوظيفة إذا كانت حالتها complite
// export const rateApplicant = async (req, res) => {
//   const { jobId } = req.params;
//   const { rating } = req.body;
//   const userId = req.user._id;

//   try {
//     const job = await Job.findById(jobId);
//     if (!job) {
//       return res.status(404).json({ message: "Job not found" });
//     }

//     // إيجاد المتقدم
//     // const applicant = job.applicants.find(
//     //   (app) => app.userId.toString() === userId.toString()
//     // );

//     // if (!applicant) {
//     //   return res.status(404).json({ message: "Applicant not found" });
//     // }

//     // التأكد أن حالة المتقدم "completed"
//     if (applicant.status !== "completed") {
//       return res.status(400).json({
//         message: "Cannot rate applicant. Status must be 'completed'.",
//       });
//     }

//     // تعيين التقييم
//     applicant.rating = rating;

//     await job.save();

//     return res.status(200).json({
//       message: "Rating updated successfully",
//       applicant,
//     });
//   } catch (error) {
//     console.error("Error updating rating:", error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };
// export const rateApplicant = async (req, res) => {
//   const { jobId, applicantId } = req.params;
//   const { rating } = req.body; // استلم ID المتقدم من الطلب
//   const employerId = req.user._id;

//   try {
//     const job = await Job.findById(jobId);

//     if (!job) {
//       return res.status(404).json({ message: "Job not found" });
//     }

//     // التأكد أن المستخدم هو صاحب الوظيفة
//     if (job.employerId.toString() !== employerId.toString()) {
//       return res
//         .status(403)
//         .json({
//           message: "You are not authorized to rate applicants for this job",
//         });
//     }

//     // إيجاد المتقدم
//     const applicant = job.applicants.find(
//       (app) => app.userId.toString() === applicantId.toString()
//     );

//     if (!applicant) {
//       return res.status(404).json({ message: "Applicant not found" });
//     }

//     if (applicant.status !== "completed") {
//       return res.status(400).json({
//         message: "Cannot rate applicant. Status must be 'completed'.",
//       });
//     }

//     // تحديث التقييم
//     applicant.rating = rating;
//     await job.save();

//     return res.status(200).json({
//       message: "Rating updated successfully",
//       applicant,
//     });
//   } catch (error) {
//     console.error("Error updating rating:", error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };


// export const rateApplicant = async (req, res) => {
//   const { jobId, applicantId } = req.params;
//   const { rating } = req.body;
//   const employerId = req.user._id;

//   try {
//     const job = await Job.findById(jobId);

//     if (!job) {
//       return res.status(404).json({ message: "Job not found" });
//     }

//     // تأكد أن المستخدم هو صاحب الوظيفة
//     if (job.employerId.toString() !== employerId.toString()) {
//       return res.status(403).json({
//         message: "You are not authorized to rate applicants for this job",
//       });
//     }

//     // إيجاد المتقدم
//     const applicant = job.applicants.find(
//       (app) => app.userId.toString() === applicantId.toString()
//     );

//     if (!applicant) {
//       return res.status(404).json({ message: "Applicant not found" });
//     }

//     // يجب أن تكون الحالة "completed"
//     if (applicant.status !== "completed") {
//       return res.status(400).json({
//         message: "Cannot rate applicant. Status must be 'completed'.",
//       });
//     }

//     // تحديث التقييم
//     applicant.rating = rating;
//     await job.save();

//     // إيجاد المستخدم المتقدم وتحديث نقاطه
//     const applicantUser = await User.findById(applicantId);
//     if (!applicantUser) {
//       return res.status(404).json({ message: "Applicant user not found" });
//     }

//     let pointsToAdd = 0;
//     switch (rating) {
//       case 5:
//         pointsToAdd = 10;
//         break;
//       case 4:
//         pointsToAdd = 7;
//         break;
//       case 3:
//         pointsToAdd = 4;
//         break;
//       case 2:
//         pointsToAdd = 2;
//         break;
//       case 1:
//         pointsToAdd = 1;
//         break;
//       default:
//         pointsToAdd = 0;
//     }

//     applicantUser.points += pointsToAdd;
//     await applicantUser.save();

//     return res.status(200).json({
//       message: "Rating updated and points added successfully",
//       applicant,
//       newPoints: applicantUser.points,
//     });
//   } catch (error) {
//     console.error("Error updating rating:", error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };

export const rateApplicant = async (req, res) => {
  const { jobId, applicantId } = req.params;
  const { rating } = req.body;
  const employerId = req.user._id;

  try {
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // التأكد من أن المستخدم هو صاحب الوظيفة
    if (job.employerId.toString() !== employerId.toString()) {
      return res.status(403).json({
        message: "You are not authorized to rate applicants for this job",
      });
    }

    // إيجاد المتقدم
    const applicant = job.applicants.find(
      (app) => app.userId.toString() === applicantId.toString()
    );

    if (!applicant) {
      return res.status(404).json({ message: "Applicant not found" });
    }

    if (applicant.status !== "completed") {
      return res.status(400).json({
        message: "Cannot rate applicant. Status must be 'completed'.",
      });
    }

    const applicantUser = await User.findById(applicantId);
    if (!applicantUser) {
      return res.status(404).json({ message: "Applicant user not found" });
    }

    // 🧠 حساب الفرق بالنقاط
    const getPointsFromRating = (rate) => {
      switch (rate) {
        case 5:
          return 10;
        case 4:
          return 7;
        case 3:
          return 4;
        case 2:
          return 2;
        case 1:
          return 1;
        default:
          return 0;
      }
    };

    const oldRating = applicant.rating || 0; // إذا أول مرة، يكون 0
    const oldPoints = getPointsFromRating(oldRating);
    const newPoints = getPointsFromRating(rating);
    const diff = newPoints - oldPoints;

    // تحديث التقييم وحساب النقاط الجديدة
    applicant.rating = rating;
    await job.save();

    applicantUser.points += diff;
    await applicantUser.save();

    return res.status(200).json({
      message: "Rating updated and points adjusted successfully",
      applicant,
      newPoints: applicantUser.points,
      ratingDifference: diff,
    });
  } catch (error) {
    console.error("Error updating rating:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};






// Express route - get job counts by category
export const countJopCategory = async (req, res) => {
  try {
    const counts = await Job.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
        },
      },
    ]);
    const result = {};
    counts.forEach((item) => {
      result[item._id] = item.count;
    });

    res.json({ success: true, data: result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

import User from "../Models/UserModel.js";
import dayjs from "dayjs";
import Job from "../Models/JopModel.js";




//عرض كل الحسابات يلي بقدمو خدمة
export const getEmployers = async (req, res) => {
  try {
    const employers = await User.find({ role: "employer" });

    if (employers.length === 0) {
      return res.status(404).json({ message: "No employers found" });
    }

    return res.status(200).json(employers);
  } catch (error) {
    console.error("Error fetching employers:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


// تغير حالة ال employer مشترك أو لا
export const toggleApproval = async (req, res) => {
  const { userId } = req.params; 
  try {
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.approved = !user.approved; 

    await user.save();

    return res
      .status(200)
      .json({ message: "User approval status updated", user });
  } catch (error) {
    console.error("Error updating approval status:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};



// الدخل الشهري
// export const getMonthlyCommission = async (req, res) => {
//   try {
//     const startOfMonth = dayjs().startOf("month").toDate();
//     const endOfMonth = dayjs().endOf("month").toDate();

//     const jobs = await Job.find({
//       createdAt: { $gte: startOfMonth, $lte: endOfMonth },
//       applicants: {
//         $elemMatch: { status: "completed" },
//       },
//     });

//     let totalCompleted = 0;
//     jobs.forEach((job) => {
//       const completed = job.applicants.filter(
//         (app) => app.status === "completed"
//       );
//       totalCompleted += completed.length;
//     });

//     const commission = totalCompleted * 10;

//     res.json({
//       month: dayjs().format("MMMM YYYY"),
//       completedApplicants: totalCompleted,
//       totalCommission: `$${commission}`,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "error" });
//   }
// };


export const getMonthlyCommission = async (req, res) => {
  try {
    const startOfMonth = dayjs().startOf("month").toDate();
    const endOfMonth = dayjs().endOf("month").toDate();

    // جلب كل الوظائف التي تحتوي على متقدمين حالتهم completed خلال هذا الشهر
    const jobs = await Job.find({
      updatedAt: { $gte: startOfMonth, $lte: endOfMonth },
      applicants: { $elemMatch: { status: "completed" } },
    });

    let totalCompleted = 0;

    jobs.forEach((job) => {
      const completed = job.applicants.filter(
        (app) => app.status === "completed"
      );
      totalCompleted += completed.length;
    });

    const commissionPerApplicant = 10;
    const totalCommission = totalCompleted * commissionPerApplicant;

    res.json({
      month: dayjs().format("MMMM YYYY"),
      completedApplicants: totalCompleted,
      commissionPerApplicant: `$${commissionPerApplicant}`,
      totalCommission: `$${totalCommission}`,
    });
  } catch (error) {
    console.error("Error calculating commission:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};




// 1. عدد المستخدمين لكل دور seeker و employer
async function countUsersByRole() {
  const seekersCount = await User.countDocuments({ role: "seeker" });
  const employersCount = await User.countDocuments({ role: "employer" });
  return { seekersCount, employersCount };
}

// 2. عدد المستخدمين الكلي
async function countAllUsers() {
  return await User.countDocuments({});
}

// 3. الربح الكلي للإدمن = 10$ * عدد الطلبات بحالة completed (في كل الوظائف)
async function totalAdminProfit() {
  // نبحث في كل الوظائف كل الطلبات المكتملة
  const jobs = await Job.find({}, "applicants");
  let completedApplicationsCount = 0;

  jobs.forEach((job) => {
    completedApplicationsCount += job.applicants.filter(
      (a) => a.status === "completed"
    ).length;
  });

  return completedApplicationsCount * 10;
}

// 4. ميزانية البونص = 20% من الربح الكلي
async function bonusBudget() {
  const profit = await totalAdminProfit();
  return profit * 0.2;
}

// 5. عدد الوظائف المنشورة (كل الوظائف)
async function countAllJobs() {
  return await Job.countDocuments({});
}

// 6. عدد الوظائف حسب الحالة (available, completed, pending)
// نفترض:
// - completed: على الأقل طلب واحد completed
// - pending: كل الطلبات pending
// - available: أي وظيفة غير مكتملة وليس كلها pending (مثلاً mix أو غير ذلك)
async function countJobsByStatus() {
  const jobs = await Job.find({}, "applicants");

  let completed = 0,
    pending = 0,
    available = 0;

  jobs.forEach((job) => {
    const statuses = job.applicants.map((a) => a.status);

    if (statuses.includes("completed")) {
      completed++;
    } else if (statuses.every((s) => s === "pending")) {
      pending++;
    } else {
      available++;
    }
  });

  return { completed, pending, available };
}

// 7. Hired Success: عدد الوظائف التي تحتوي طلبات بحالة "completed" أو "accepted"
async function countHiredSuccessJobs() {
  const jobs = await Job.find({}, "applicants");

  let hiredSuccessCount = 0;

  jobs.forEach((job) => {
    if (
      job.applicants.some(
        (a) => a.status === "completed" || a.status === "accepted"
      )
    ) {
      hiredSuccessCount++;
    }
  });

  return hiredSuccessCount;
}

// 8. أكثر صاحب عمل نشر وظائف خلال الشهر الحالي
async function topEmployerThisMonth() {
  const firstDayOfMonth = new Date();
  firstDayOfMonth.setDate(1);
  firstDayOfMonth.setHours(0, 0, 0, 0);

  const pipeline = [
    { $match: { createdAt: { $gte: firstDayOfMonth } } },
    { $group: { _id: "$employerId", jobCount: { $sum: 1 } } },
    { $sort: { jobCount: -1 } },
    { $limit: 1 },
    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "employer",
      },
    },
    { $unwind: "$employer" },
    {
      $project: {
        _id: 0,
        employerId: "$_id",
        jobCount: 1,
        employerName: "$employer.name",
        employerEmail: "$employer.email",
      },
    },
  ];

  const result = await Job.aggregate(pipeline);
  return result[0] || null;
}


export const adminSee =  async (req, res) => {
  try {
    const [
      usersCount,
      allUsers,
      adminProfit,
      bonus,
      jobsCount,
      jobsStatus,
      hiredSuccess,
      topEmployer,
    ] = await Promise.all([
      countUsersByRole(),
      countAllUsers(),
      totalAdminProfit(),
      bonusBudget(),
      countAllJobs(),
      countJobsByStatus(),
      countHiredSuccessJobs(),
      topEmployerThisMonth(),
    ]);

    res.json({
      usersByRole: usersCount,
      totalUsers: allUsers,
      adminProfit,
      bonusBudget: bonus,
      totalJobs: jobsCount,
      jobsStatus,
      hiredSuccess,
      topEmployer,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};



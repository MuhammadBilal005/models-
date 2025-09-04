'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const process = require('process');
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || 'development';
const config = require('../config/database.js')[env];
const db = {};

let sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    config
  );
}

// Import models from the models directory
fs.readdirSync(__dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 && file !== basename && file.slice(-3) === '.js'
    );
  })
  .forEach(file => {
    const model = require(path.join(__dirname, file))(
      sequelize,
      Sequelize.DataTypes
    );
    db[model.name] = model;
  });

// Import new models that don't follow the standard pattern
const Departments = require('./Departments')(sequelize, Sequelize.DataTypes);
const UserDepartment = require('./UserDepartment.js')(
  sequelize,
  Sequelize.DataTypes
);
const Users = require('./Users')(sequelize, Sequelize.DataTypes);
const Roles = require('./Roles')(sequelize, Sequelize.DataTypes);
const Permissions = require('./Permissions')(sequelize, Sequelize.DataTypes);
// RolePermission model removed - using DefaultPermissions and UserPermissions instead
const UserPermission = require('./UserPermission')(
  sequelize,
  Sequelize.DataTypes
);
const DefaultPermission = require('./DefaultPermission')(
  sequelize,
  Sequelize.DataTypes
);
const UserQualification = require('./UserQualification')(
  sequelize,
  Sequelize.DataTypes
);
const Designations = require('./Designations')(sequelize, Sequelize.DataTypes);
const ActivityLogs = require('./ActivityLog')(sequelize, Sequelize.DataTypes);

// Import bot-related models
const Voices = require('./Voices')(sequelize, Sequelize.DataTypes);
const Bots = require('./Bots')(sequelize, Sequelize.DataTypes);
const Functions = require('./Functions')(sequelize, Sequelize.DataTypes);
const BotConfiguration = require('./BotConfiguration')(
  sequelize,
  Sequelize.DataTypes
);
const BotFunction = require('./BotFunction')(sequelize, Sequelize.DataTypes);
const BotDocument = require('./BotDocument')(sequelize, Sequelize.DataTypes);

// Import campaign-related models
const Campaigns = require('./Campaigns')(sequelize, Sequelize.DataTypes);
const CampaignSchedule = require('./CampaignSchedule')(
  sequelize,
  Sequelize.DataTypes
);
const CampaignOutcome = require('./CampaignOutcome')(
  sequelize,
  Sequelize.DataTypes
);
const CampaignsScorecards = require('./CampaignsScorecards.js')(
  sequelize,
  Sequelize.DataTypes
);
const CampaignWrapUpCodes = require('./CampaignWrapUpCodes')(
  sequelize,
  Sequelize.DataTypes
);
const Leads = require('./Leads')(sequelize, Sequelize.DataTypes);

// Import training-related models
const Training = require('./Training')(sequelize, Sequelize.DataTypes);
const UserTrainingCampaign = require('./UserTrainingCampaign')(
  sequelize,
  Sequelize.DataTypes
);

// Import Numbers model
const Numbers = require('./Numbers')(sequelize, Sequelize.DataTypes);

// Import IVR and Lead management models
const IvrFlow = require('./IvrFlow')(sequelize, Sequelize.DataTypes);
const LeadsList = require('./LeadsList')(sequelize, Sequelize.DataTypes);

// Import call-related models
const CallLog = require('./CallLog')(sequelize, Sequelize.DataTypes);
const CallDetail = require('./CallDetail')(sequelize, Sequelize.DataTypes);

// Import leave-related models
const LeaveBalanceHistory = require('./LeaveBalanceHistory')(
  sequelize,
  Sequelize.DataTypes
);
const Leave = require('./Leave')(sequelize, Sequelize.DataTypes);
const LeaveRequest = require('./LeaveRequest')(sequelize, Sequelize.DataTypes);

// Import attendance-related models
const AttendanceDetail = require('./AttendanceDetail')(
  sequelize,
  Sequelize.DataTypes
);
const Attendance = require('./Attendance')(sequelize, Sequelize.DataTypes);

// Import training and utility models
const Languages = require('./Languages')(sequelize, Sequelize.DataTypes);

// Import KPI-related models
const KPIs = require('./KPIs')(sequelize, Sequelize.DataTypes);
const KPIMetrics = require('./KPIMetrics')(sequelize, Sequelize.DataTypes);
const MonthlyKPI = require('./MonthlyKPI')(sequelize, Sequelize.DataTypes);

// Import analytics and scoring models
const Indicator = require('./Indicator')(sequelize, Sequelize.DataTypes);
const IndicatorScore = require('./IndicatorScore')(
  sequelize,
  Sequelize.DataTypes
);
const Scorecards = require('./Scorecards')(sequelize, Sequelize.DataTypes);
const ScorecardIndicator = require('./ScorecardIndicator')(
  sequelize,
  Sequelize.DataTypes
);

const ScorecardCall = require('./ScorecardCall')(
  sequelize,
  Sequelize.DataTypes
);
const ConversationScores = require('./ConversationScores')(
  sequelize,
  Sequelize.DataTypes
);

// Import wrap-up code model
const WrapUpCode = require('./WrapUpCode')(sequelize, Sequelize.DataTypes);

// Import conversation message model
const ConversationMessage = require('./ConversationMessage')(
  sequelize,
  Sequelize.DataTypes
);

// Import users campaigns junction model
const UserCampaigns = require('./UserCampaigns')(
  sequelize,
  Sequelize.DataTypes
);

// Import socials model
const Socials = require('./Socials')(sequelize, Sequelize.DataTypes);

// Import IVR-related models
const IVRPrompts = require('./IVRPrompts')(sequelize, Sequelize.DataTypes);
const IVRNodes = require('./IVRNodes')(sequelize, Sequelize.DataTypes);
const IVRRoutes = require('./IVRRoutes')(sequelize, Sequelize.DataTypes);

// Import hold music model
const HoldMusic = require('./HoldMusic')(sequelize, Sequelize.DataTypes);

// Import user breaks model
const UserBreaks = require('./UserBreaks')(sequelize, Sequelize.DataTypes);

// Import public holidays model
const PublicHolidays = require('./PublicHolidays')(
  sequelize,
  Sequelize.DataTypes
);

// Import campaigns leads list junction model
const CampaignsLeadsList = require('./CampaignsLeadsList')(
  sequelize,
  Sequelize.DataTypes
);

// Import capacity planning models
const CapacityPlanning = require('./CapacityPlanning')(
  sequelize,
  Sequelize.DataTypes
);

const ShiftSchedule = require('./ShiftSchedule')(
  sequelize,
  Sequelize.DataTypes
);

const PlanningReports = require('./PlanningReport')(
  sequelize,
  Sequelize.DataTypes
);

const Shifts = require('./Shifts')(sequelize, Sequelize.DataTypes);
const SwapRequest = require('./SwapRequest')(sequelize, Sequelize.DataTypes);

// Add to db object
db.Departments = Departments;
db.UserDepartment = UserDepartment;
db.Users = Users;
db.Roles = Roles;
db.Permissions = Permissions;
db.UserPermission = UserPermission;
db.DefaultPermission = DefaultPermission;
db.UserQualification = UserQualification;
db.Designations = Designations;
db.ActivityLogs = ActivityLogs;

// Add bot-related models to db object
db.Voices = Voices;
db.Bots = Bots;
db.Functions = Functions;
db.BotConfiguration = BotConfiguration;
db.BotFunction = BotFunction;
db.BotDocument = BotDocument;

// Add campaign-related models to db object
db.Campaigns = Campaigns;
db.CampaignSchedule = CampaignSchedule;
db.CampaignOutcome = CampaignOutcome;
db.CampaignsScorecards = CampaignsScorecards;
db.CampaignWrapUpCodes = CampaignWrapUpCodes;
db.Leads = Leads;
db.Numbers = Numbers;
db.IvrFlow = IvrFlow;
db.LeadsList = LeadsList;

// Add training-related models to db object
db.Training = Training;
db.UserTrainingCampaign = UserTrainingCampaign;

// Add call-related models to db object
db.CallLog = CallLog;
db.CallDetail = CallDetail;

// Add leave-related models to db object

db.LeaveBalanceHistory = LeaveBalanceHistory;
db.Leave = Leave;
db.LeaveRequest = LeaveRequest;

// Add attendance-related models to db object
db.AttendanceDetail = AttendanceDetail;
db.Attendance = Attendance;

// Add training and utility models to db object
db.Languages = Languages;

// Add KPI-related models to db object
db.KPIs = KPIs;
db.KPIMetrics = KPIMetrics;
db.MonthlyKPI = MonthlyKPI;

// Add analytics and scoring models to db object
db.Indicator = Indicator;
db.IndicatorScore = IndicatorScore;
db.Scorecards = Scorecards;
db.ScorecardIndicator = ScorecardIndicator;
db.ScorecardCall = ScorecardCall;
db.ConversationScores = ConversationScores;

// Add wrap-up code model to db object
db.WrapUpCode = WrapUpCode;

// Add conversation message model to db object
db.ConversationMessage = ConversationMessage;

// Add users campaigns junction model to db object
db.UserCampaigns = UserCampaigns;

// Add socials model to db object
db.Socials = Socials;

// Add IVR-related models to db object
db.IVRPrompts = IVRPrompts;
db.IVRNodes = IVRNodes;
db.IVRRoutes = IVRRoutes;

// Add hold music model to db object
db.HoldMusic = HoldMusic;

// Add user breaks model to db object
db.UserBreaks = UserBreaks;

// Add public holidays model to db object
db.PublicHolidays = PublicHolidays;

// Add campaigns leads list junction model to db object
db.CampaignsLeadsList = CampaignsLeadsList;

// Add capacity planning models to db object
db.CapacityPlanning = CapacityPlanning;
db.ShiftSchedule = ShiftSchedule;
db.PlanningReports = PlanningReports;
db.Shifts = Shifts;
db.SwapRequest = SwapRequest;

// Define associations
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

// Department associations - using parent_id and top_id for hierarchy
Departments.hasMany(Departments, {
  as: 'children',
  foreignKey: 'parent_id',
  sourceKey: 'id',
});
Departments.belongsTo(Departments, {
  as: 'parent',
  foreignKey: 'parent_id',
  targetKey: 'id',
});

// Department-User associations (using UserDepartment as junction table)
Departments.hasMany(UserDepartment, {
  foreignKey: 'department_id',
  as: 'departmentUserDepartments',
});
Users.hasMany(UserDepartment, { foreignKey: 'user_id', as: 'userDepartments' });

// Many-to-many association between Users and Departments
Users.belongsToMany(Departments, {
  through: UserDepartment,
  foreignKey: 'user_id',
  otherKey: 'department_id',
  as: 'departments',
});
Departments.belongsToMany(Users, {
  through: UserDepartment,
  foreignKey: 'department_id',
  otherKey: 'user_id',
  as: 'users',
});

// UserDepartment associations
UserDepartment.belongsTo(Departments, { foreignKey: 'department_id' });
UserDepartment.belongsTo(Users, { foreignKey: 'user_id' });

// Role-User associations (one role per user)
Roles.hasMany(Users, { foreignKey: 'role_id', as: 'users' });
Users.belongsTo(Roles, { foreignKey: 'role_id', as: 'role' });

// Role-DefaultPermission associations
Roles.hasMany(DefaultPermission, {
  foreignKey: 'role_id',
  as: 'defaultPermissions',
});
DefaultPermission.belongsTo(Roles, { foreignKey: 'role_id', as: 'role' });

// Permission-DefaultPermission associations
Permissions.hasMany(DefaultPermission, {
  foreignKey: 'permission_id',
  as: 'defaultPermissions',
});
DefaultPermission.belongsTo(Permissions, {
  foreignKey: 'permission_id',
  as: 'permission',
});

// User-Designation associations (direct foreign key)
Users.belongsTo(Designations, {
  foreignKey: 'designation_id',
  as: 'designation',
});
Designations.hasMany(Users, { foreignKey: 'designation_id', as: 'users' });

// User-Permission associations
Users.belongsToMany(Permissions, {
  through: UserPermission,
  foreignKey: 'user_id',
  otherKey: 'permission_id',
  as: 'permissions',
});
Permissions.belongsToMany(Users, {
  through: UserPermission,
  foreignKey: 'permission_id',
  otherKey: 'user_id',
  as: 'users',
});

// User-UserQualification associations
Users.hasMany(UserQualification, {
  foreignKey: 'user_id',
  as: 'qualifications',
});
UserQualification.belongsTo(Users, { foreignKey: 'user_id', as: 'user' });

// UserPermission associations
Users.hasMany(UserPermission, { foreignKey: 'user_id', as: 'userPermissions' });
UserPermission.belongsTo(Users, { foreignKey: 'user_id', as: 'user' });
Permissions.hasMany(UserPermission, {
  foreignKey: 'permission_id',
  as: 'userPermissions',
});
UserPermission.belongsTo(Permissions, {
  foreignKey: 'permission_id',
  as: 'permission',
});

// BotConfiguration associations
BotConfiguration.belongsTo(Bots, {
  foreignKey: 'bot_id',
  as: 'configuration_bot',
});

// BotFunction associations (these are handled by the many-to-many relationships)
// BotFunction.belongsTo(Bots, { foreignKey: 'bot_id', as: 'function_bot' });
// BotFunction.belongsTo(Functions, { foreignKey: 'function_id', as: 'function' });

// BotDocument associations
BotDocument.belongsTo(Bots, { foreignKey: 'bot_id', as: 'document_bot' });

// CampaignSchedule associations
CampaignSchedule.belongsTo(Campaigns, {
  foreignKey: 'campaign_id',
  as: 'scheduled_campaign',
});

// CampaignOutcome associations
CampaignOutcome.belongsTo(Campaigns, {
  foreignKey: 'campaign_id',
  as: 'outcome_campaign',
});

// Lead associations
Leads.belongsTo(Campaigns, { foreignKey: 'campaign_id', as: 'lead_campaign' });

// CallLog associations
CallLog.belongsTo(Departments, {
  foreignKey: 'department_id',
  as: 'call_department',
});
CallLog.belongsTo(Users, { foreignKey: 'user_id', as: 'call_user' });
CallLog.belongsTo(Bots, { foreignKey: 'bot_id', as: 'call_bot' });
CallLog.hasMany(CallDetail, { foreignKey: 'call_log_id', as: 'call_details' });

// CallDetail associations
CallDetail.belongsTo(CallLog, {
  foreignKey: 'call_log_id',
  as: 'detail_call_log',
});

LeaveBalanceHistory.belongsTo(Users, {
  foreignKey: 'user_id',
  as: 'balance_user',
});

// AttendanceDetail associations
AttendanceDetail.belongsTo(Attendance, {
  foreignKey: 'attendance_id',
  as: 'detail_attendance',
});

// User associations for new models
Users.hasMany(Campaigns, { foreignKey: 'created_by', as: 'campaigns_created' });
Users.hasMany(CallLog, { foreignKey: 'user_id', as: 'call_logs' });
Users.hasMany(LeaveBalanceHistory, {
  foreignKey: 'user_id',
  as: 'leave_balance_history',
});

// Department associations for new models
Departments.hasMany(CallLog, { foreignKey: 'department_id', as: 'call_logs' });

// Bot associations for new models
Bots.hasMany(CallLog, { foreignKey: 'bot_id', as: 'call_logs' });

// Attendance associations for new models
Attendance.hasMany(AttendanceDetail, {
  foreignKey: 'attendance_id',
  as: 'details',
});

Attendance.hasMany(UserBreaks, {
  foreignKey: 'attendance_id',
  as: 'breaks',
});

UserBreaks.belongsTo(Attendance, {
  foreignKey: 'attendance_id',
  as: 'attendance',
});

// KPI associations
KPIs.belongsTo(Departments, { foreignKey: 'department_id', as: 'department' });
KPIs.hasMany(KPIMetrics, { foreignKey: 'KPI_id', as: 'metrics' });
KPIs.hasMany(MonthlyKPI, { foreignKey: 'KPI_id', as: 'monthly_kpis' });

KPIMetrics.belongsTo(KPIs, { foreignKey: 'KPI_id', as: 'kpi' });

MonthlyKPI.belongsTo(KPIs, { foreignKey: 'KPI_id', as: 'kpi' });
MonthlyKPI.belongsTo(Users, { foreignKey: 'user_id', as: 'user' });

// Department associations for KPIs
Departments.hasMany(KPIs, { foreignKey: 'department_id', as: 'kpis' });

// User associations for KPIs
Users.hasMany(MonthlyKPI, { foreignKey: 'user_id', as: 'monthly_kpis' });

// Analytics and Scoring associations
Indicator.belongsTo(Departments, {
  foreignKey: 'department_id',
  as: 'department',
});

Scorecards.hasMany(ConversationScores, {
  foreignKey: 'scorecard_id',
  as: 'ConversationScores',
});

// ScorecardIndicator associations
Scorecards.hasMany(ScorecardIndicator, {
  foreignKey: 'scorecard_id',
  as: 'indicators',
});

ConversationScores.belongsTo(Departments, {
  foreignKey: 'department_id',
  as: 'department',
});
ConversationScores.belongsTo(Scorecards, {
  foreignKey: 'scorecard_id',
  as: 'scorecard',
});
ConversationScores.belongsTo(CallLog, {
  foreignKey: 'call_id',
  as: 'call_log',
});

// Department associations for analytics
Departments.hasMany(Indicator, {
  foreignKey: 'department_id',
  as: 'indicators',
});

Departments.hasMany(ConversationScores, {
  foreignKey: 'department_id',
  as: 'ConversationScores',
});

// CallLog associations for scoring
CallLog.hasMany(ConversationScores, {
  foreignKey: 'call_id',
  as: 'ConversationScores',
});

// ConversationMessage associations
ConversationMessage.belongsTo(CallLog, {
  foreignKey: 'call_id',
  as: 'call_log',
});

// CallLog associations for conversation messages
CallLog.hasMany(ConversationMessage, {
  foreignKey: 'call_id',
  as: 'conversation_messages',
});

// Many-to-many associations through UserCampaigns
Users.belongsToMany(Campaigns, {
  through: UserCampaigns,
  foreignKey: 'user_id',
  otherKey: 'campaign_id',
  as: 'assigned_campaigns',
});

// Shift Schedule associations
ShiftSchedule.belongsTo(Users, {
  foreignKey: 'user_id',
  as: 'user',
});

ShiftSchedule.belongsTo(Users, {
  foreignKey: 'assigned_by',
  as: 'assignedBy',
});

ShiftSchedule.belongsTo(Shifts, {
  foreignKey: 'shift_id',
  as: 'shift',
});

// User associations for capacity planning
Users.hasMany(CapacityPlanning, {
  foreignKey: 'planned_by',
  as: 'capacity_plans',
});

Users.hasMany(ShiftSchedule, {
  foreignKey: 'user_id',
  as: 'shift_schedules',
});

// Shift associations for capacity planning
Shifts.hasMany(ShiftSchedule, {
  foreignKey: 'shift_id',
  as: 'schedules',
});

// SwapRequest associations
SwapRequest.belongsTo(Users, {
  foreignKey: 'requested_by',
  as: 'RequestedByUser',
});

SwapRequest.belongsTo(Users, {
  foreignKey: 'swap_to_userid',
  as: 'SwapToUser',
});

SwapRequest.belongsTo(Users, {
  foreignKey: 'approved_by',
  as: 'ApprovedByUser',
});

SwapRequest.belongsTo(Shifts, {
  foreignKey: 'shift_id',
  as: 'Shift',
});

SwapRequest.belongsTo(Shifts, {
  foreignKey: 'swap_shift_id',
  as: 'SwapShift',
});

// User associations for swap requests
Users.hasMany(SwapRequest, {
  foreignKey: 'requested_by',
  as: 'swap_requests_requested',
});

Users.hasMany(SwapRequest, {
  foreignKey: 'swap_to_userid',
  as: 'swap_requests_swap_to',
});

Users.hasMany(SwapRequest, {
  foreignKey: 'approved_by',
  as: 'swap_requests_approved',
});

// Shift associations for swap requests
Shifts.hasMany(SwapRequest, {
  foreignKey: 'shift_id',
  as: 'swap_requests_current',
});

Shifts.hasMany(SwapRequest, {
  foreignKey: 'swap_shift_id',
  as: 'swap_requests_target',
});

// Remaining associations - REMOVED (likely defined in individual model files)
// Most associations should be defined in individual model files via their associate() functions
// to avoid duplicate alias conflicts. Keeping only essential associations that are not defined elsewhere.

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;

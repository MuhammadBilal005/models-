const { sequelize, connectDB } = require('./db');

// Import Models
const User = require('./User');
const Role = require('./Role');
const Contact = require('./Contact');
const Ticket = require('./Ticket');
const TicketComment = require('./TicketComment');
const WhatsAppAccount = require('./WhatsAppAccount');
const MessageTemplate = require('./MessageTemplate');
const Conversation = require('./Conversation');
const Message = require('./Message');
const ChatQueue = require('./ChatQueue');
const ImportLog = require('./ImportLog');
const Subscription = require('./Subscription');
const SubscriptionPlan = require('./SubscriptionPlan');
const Campaign = require('./Campaign');
const CampaignRecipient = require('./CampaignRecipient');
const Status = require('./Status');
const Source = require('./Source');
const Group = require('./Group');
const Tenant = require('./Tenant');
const PlatformPermission = require('./PlatformPermission');
const TenantPlanPermission = require('./TenantPlanPermission');
const RolePermission = require('./RolePermission');
const UserRole = require('./UserRole');
const PlanPermission = require('./PlanPermission');
const UserPermission = require('./UserPermission');
const AuditLog = require('./AuditLog');
const EmailTemplate = require('./EmailTemplate');
const BotInstruction = require('./BotInstruction');
const TenantSetting = require('./TenantSetting');
const UserPinnedConversation = require('./UserPinnedConversation');
const PdfTemplate = require('./PdfTemplate');
const PlatformSetting = require('./PlatformSetting');
const BotFlow = require('./BotFlow');

// Define Associations

// RBAC Associations
Tenant.hasMany(User, { foreignKey: 'tenantId', as: 'users' });
User.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

Tenant.hasMany(WhatsAppAccount, { foreignKey: 'tenantId', as: 'whatsappAccounts' });
WhatsAppAccount.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

Tenant.hasOne(TenantSetting, { foreignKey: 'tenantId', as: 'settings' });
TenantSetting.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

Tenant.hasMany(Contact, { foreignKey: 'tenantId', as: 'contacts' });
Contact.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

Tenant.hasMany(Conversation, { foreignKey: 'tenantId', as: 'conversations' });
Conversation.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

Tenant.hasMany(MessageTemplate, { foreignKey: 'tenantId', as: 'messageTemplates' });
MessageTemplate.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

Tenant.hasMany(Campaign, { foreignKey: 'tenantId', as: 'campaigns' });
Campaign.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

Tenant.hasMany(ChatQueue, { foreignKey: 'tenantId', as: 'chatQueues' });
ChatQueue.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

Tenant.hasMany(Role, { foreignKey: 'tenantId', as: 'roles' });
Role.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

Tenant.hasMany(TenantPlanPermission, { foreignKey: 'tenantId', as: 'planPermissions' });
TenantPlanPermission.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

Tenant.hasMany(Subscription, { foreignKey: 'tenantId', as: 'subscriptions' });
Subscription.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

SubscriptionPlan.hasMany(Subscription, { foreignKey: 'planId', as: 'subscriptions' });
Subscription.belongsTo(SubscriptionPlan, { foreignKey: 'planId', as: 'plan' });

PlatformPermission.hasMany(TenantPlanPermission, { foreignKey: 'permissionId', as: 'tenantPlanPermissions' });
TenantPlanPermission.belongsTo(PlatformPermission, { foreignKey: 'permissionId', as: 'permission' });

Role.belongsToMany(PlatformPermission, { through: RolePermission, foreignKey: 'roleId', as: 'permissions' });
PlatformPermission.belongsToMany(Role, { through: RolePermission, foreignKey: 'permissionId', as: 'roles' });

PlatformPermission.hasMany(PlanPermission, { foreignKey: 'permissionId', as: 'planPermissionTemplates' });
PlanPermission.belongsTo(PlatformPermission, { foreignKey: 'permissionId', as: 'permission' });

User.belongsToMany(Role, { through: UserRole, foreignKey: 'userId', as: 'roles' });
Role.belongsToMany(User, { through: UserRole, foreignKey: 'roleId', as: 'users' });

// Unified user permission overrides (grant + revoke in one table)
User.hasMany(UserPermission, { foreignKey: 'userId', as: 'permissionOverrides' });
UserPermission.belongsTo(User, { foreignKey: 'userId', as: 'user' });
UserPermission.belongsTo(PlatformPermission, { foreignKey: 'permissionId', as: 'permission' });
PlatformPermission.hasMany(UserPermission, { foreignKey: 'permissionId', as: 'userOverrides' });

Tenant.hasMany(UserPermission, { foreignKey: 'tenantId', as: 'userPermissions' });
UserPermission.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

Tenant.hasMany(AuditLog, { foreignKey: 'tenantId', as: 'auditLogs' });
AuditLog.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

User.hasMany(AuditLog, { foreignKey: 'actorId', as: 'actorAuditLogs' });
AuditLog.belongsTo(User, { foreignKey: 'actorId', as: 'actor' });

Tenant.hasMany(BotInstruction, { foreignKey: 'tenantId', as: 'botInstructions' });
BotInstruction.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

Tenant.hasMany(BotFlow, { foreignKey: 'tenantId', as: 'botFlows' });
BotFlow.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

// Ticket Associations
Tenant.hasMany(Ticket, { foreignKey: 'tenantId', as: 'tickets' });
Ticket.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

User.hasMany(Ticket, { foreignKey: 'creatorId', as: 'createdTickets' });
Ticket.belongsTo(User, { foreignKey: 'creatorId', as: 'creator' });

User.hasMany(Ticket, { foreignKey: 'assignedToId', as: 'assignedTickets' });
Ticket.belongsTo(User, { foreignKey: 'assignedToId', as: 'assignee' });

// Ticket Comment Associations
Ticket.hasMany(TicketComment, { foreignKey: 'ticketId', as: 'comments' });
TicketComment.belongsTo(Ticket, { foreignKey: 'ticketId', as: 'ticket' });

User.hasMany(TicketComment, { foreignKey: 'userId', as: 'ticketComments' });
TicketComment.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Contact <-> User (Assigned Staff)
User.hasMany(Contact, { foreignKey: 'assignedToId', as: 'contacts' });
Contact.belongsTo(User, { foreignKey: 'assignedToId', as: 'assignedStaff' });

// Contact <-> User (Assigned Staff)

// Contact <-> Messages
Contact.hasMany(Message, { foreignKey: 'contactId', as: 'messages' });
Message.belongsTo(Contact, { foreignKey: 'contactId', as: 'contact' });

// Message <-> User (Sender)
User.hasMany(Message, { foreignKey: 'sentBy', as: 'sentMessages' });
Message.belongsTo(User, { foreignKey: 'sentBy', as: 'sender' });

// Conversation Associations
User.hasMany(Conversation, { foreignKey: 'assignedToId', as: 'conversations' });
Conversation.belongsTo(User, { foreignKey: 'assignedToId', as: 'assignedAgent' });

Conversation.hasMany(Message, { foreignKey: 'conversationId', as: 'messages' });
Message.belongsTo(Conversation, { foreignKey: 'conversationId', as: 'conversation' });

// ChatQueue Associations
Conversation.hasOne(ChatQueue, { foreignKey: 'conversationId', as: 'queueItem' });
ChatQueue.belongsTo(Conversation, { foreignKey: 'conversationId', as: 'conversation' });

// UserPinnedConversation Associations
User.hasMany(UserPinnedConversation, { foreignKey: 'userId', as: 'pinnedConversations' });
UserPinnedConversation.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Conversation.hasMany(UserPinnedConversation, { foreignKey: 'conversationId', as: 'pins' });
UserPinnedConversation.belongsTo(Conversation, { foreignKey: 'conversationId', as: 'conversation' });

Tenant.hasMany(UserPinnedConversation, { foreignKey: 'tenantId', as: 'userPins' });
UserPinnedConversation.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

User.hasMany(ChatQueue, { foreignKey: 'assignedToId', as: 'assignedQueueItems' });
ChatQueue.belongsTo(User, { foreignKey: 'assignedToId', as: 'assignedAgent' });

// PdfTemplate Associations
Tenant.hasMany(PdfTemplate, { foreignKey: 'tenantId', as: 'pdfTemplates' });
PdfTemplate.belongsTo(Tenant, { foreignKey: 'tenantId', as: 'tenant' });

MessageTemplate.belongsTo(PdfTemplate, { foreignKey: 'pdfTemplateId', as: 'pdfTemplate' });
PdfTemplate.hasMany(MessageTemplate, { foreignKey: 'pdfTemplateId', as: 'messageTemplates' });

// Campaign Associations
Campaign.hasMany(CampaignRecipient, { foreignKey: 'campaignId', as: 'recipients' });
CampaignRecipient.belongsTo(Campaign, { foreignKey: 'campaignId', as: 'campaign' });

Contact.hasMany(CampaignRecipient, { foreignKey: 'contactId', as: 'campaignRecipients' });
CampaignRecipient.belongsTo(Contact, { foreignKey: 'contactId', as: 'contact' });

MessageTemplate.hasMany(Campaign, { foreignKey: 'templateId', as: 'campaigns' });
Campaign.belongsTo(MessageTemplate, { foreignKey: 'templateId', as: 'template' });

// --- Global Audit Hooks ---
const cls = require('cls-hooked');
const IGNORED_MODELS = ['AuditLog', 'Message', 'ChatQueue', 'Conversation', 'UserPinnedConversation'];

const createAuditLog = async (instance, action) => {
  const modelName = instance.constructor.name;
  if (IGNORED_MODELS.includes(modelName)) return;

  const namespace = cls.getNamespace('wab2c-namespace');
  if (!namespace) return;

  const req = namespace.get('req');
  if (!req) return; // Only log if triggered by an HTTP request

  const actorId = req.user?.id || null;
  const tenantId = req.user?.tenantId || req.tenantId || null;
  
  let before = null;
  let after = null;

  if (action === 'CREATE') {
    after = instance.get({ plain: true });
  } else if (action === 'UPDATE') {
    before = instance.previous();
    after = instance.get({ plain: true });
    // Exclude password updates or other sensitive info if needed
    if (after.password) delete after.password;
    if (before && before.password) delete before.password;
  } else if (action === 'DELETE') {
    before = instance.get({ plain: true });
  }

  // Fire and forget
  AuditLog.create({
    tenantId,
    actorId,
    entityName: modelName,
    entityId: instance.id?.toString() || null,
    action,
    changes: { before, after },
    endpoint: req.originalUrl,
    method: req.method,
    ipAddress: req.ip,
    userAgent: req.get('user-agent'),
  }).catch(err => console.error('Failed to create audit log:', err));
};

sequelize.addHook('afterCreate', (instance, options) => createAuditLog(instance, 'CREATE', options));
sequelize.addHook('afterUpdate', (instance, options) => createAuditLog(instance, 'UPDATE', options));
sequelize.addHook('afterDestroy', (instance, options) => createAuditLog(instance, 'DELETE', options));

module.exports = {
  sequelize,
  connectDB,
  User,
  Role,
  Contact,
  Ticket,
  TicketComment,
  WhatsAppAccount,
  MessageTemplate,
  Conversation,
  Message,
  ChatQueue,
  ImportLog,
  Subscription,
  SubscriptionPlan,
  Campaign,
  CampaignRecipient,
  Status,
  Source,
  Group,
  Tenant,
  PlatformPermission,
  TenantPlanPermission,
  RolePermission,
  UserRole,
  PlanPermission,
  // Legacy aliases — kept so any remaining references don't crash
  TenantDefaultPermission: PlanPermission,
  UserPermission,
  AuditLog,
  EmailTemplate,
  BotInstruction,
  TenantSetting,
  UserPinnedConversation,
  PdfTemplate,
  PlatformSetting,
  BotFlow,
};

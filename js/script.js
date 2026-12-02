/* ==========================================================================
   SF DevDocs — Unified Mobile-First Interactive Engine & Metadata Catalog
   ========================================================================== */
const METADATA_ITEMS = [
  {
    "id": "1",
    "category": "Integrations",
    "commonName": "Named Credential (Modern)",
    "orgBrowser": "Named Credentials",
    "cliType": "NamedCredential",
    "folderPath": "namedCredentials/<Name>.namedCredential-meta.xml",
    "cliCmd": "sf project retrieve start -m \"NamedCredential\" -m \"ExternalCredential\" -m \"PermissionSet\" -m \"RemoteSiteSetting\"",
    "related": [
      {
        "type": "ExternalCredential",
        "folder": "externalCredentials/",
        "note": "Defines authentication protocol (OAuth 2.0, Custom Header, AWS SigV4) and principals.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "PermissionSet",
        "folder": "permissionsets/",
        "note": "Grants users access to the External Credential Principal for callouts.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "RemoteSiteSetting",
        "folder": "remoteSiteSettings/",
        "note": "Relevant for legacy callouts or endpoints not using Named Credentials.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "NamedCredential",
      "ExternalCredential",
      "PermissionSet",
      "RemoteSiteSetting"
    ],
    "retrieveScopeNote": "Retrieves all members of the listed metadata types, not only components linked to this Named Credential. RemoteSiteSetting is conditional; modern Named Credentials normally do not require it."
  },
  {
    "id": "2",
    "category": "Data Model",
    "commonName": "Custom Object",
    "orgBrowser": "Custom Objects",
    "cliType": "CustomObject",
    "folderPath": "objects/<Object__c>/<Object__c>.object-meta.xml",
    "cliCmd": "sf project retrieve start -m \"CustomObject\" -m \"Layout\" -m \"FlexiPage\" -m \"CustomTab\" -m \"ApexTrigger\" -m \"PermissionSet\"",
    "related": [
      {
        "type": "Layout",
        "folder": "layouts/",
        "note": "Page layouts are separate metadata and are not retrieved automatically with CustomObject.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "FlexiPage",
        "folder": "flexipages/",
        "note": "Lightning Record Page associated with the object.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "CustomTab",
        "folder": "tabs/",
        "note": "Custom tab used to expose the object through navigation.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "ApexTrigger",
        "folder": "triggers/",
        "note": "Triggers associated with the object.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "PermissionSet",
        "folder": "permissionsets/",
        "note": "Grants Object CRUD and Field-Level Security (FLS).",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "CustomObject",
      "Layout",
      "FlexiPage",
      "CustomTab",
      "ApexTrigger",
      "PermissionSet"
    ],
    "retrieveScopeNote": "Retrieves all members of the listed metadata types, not only components linked to this object. Related metadata types are conditional."
  },
  {
    "id": "3",
    "category": "Data Model",
    "commonName": "Custom Field",
    "orgBrowser": "Custom Objects → Fields",
    "cliType": "CustomField",
    "folderPath": "objects/<Object>/fields/<Field__c>.field-meta.xml",
    "cliCmd": "sf project retrieve start -m \"CustomField\" -m \"PermissionSet\" -m \"Layout\" -m \"GlobalValueSet\"",
    "related": [
      {
        "type": "PermissionSet",
        "folder": "permissionsets/",
        "note": "FLS permissions for the field.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "Layout",
        "folder": "layouts/",
        "note": "Page layouts on which the field is placed.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "GlobalValueSet",
        "folder": "globalValueSets/",
        "note": "Shared picklist values when the field references a Global Value Set.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "CustomField",
      "PermissionSet",
      "Layout",
      "GlobalValueSet"
    ],
    "retrieveScopeNote": "Retrieves all members of the listed metadata types, not only components linked to this field. GlobalValueSet is conditional."
  },
  {
    "id": "4",
    "category": "Automation",
    "commonName": "Validation Rule",
    "orgBrowser": "Custom Objects → Validation Rules",
    "cliType": "ValidationRule",
    "folderPath": "objects/<Object>/validationRules/<Rule>.validationRule-meta.xml",
    "cliCmd": "sf project retrieve start -m \"ValidationRule\" -m \"CustomField\"",
    "related": [
      {
        "type": "CustomField",
        "folder": "objects/<Object>/fields/",
        "note": "Custom fields referenced in the validation formula.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "ValidationRule",
      "CustomField"
    ],
    "retrieveScopeNote": "Retrieves all Validation Rules and Custom Fields in the retrieve scope, not only the fields referenced by a particular rule."
  },
  {
    "id": "5",
    "category": "Code & UI",
    "commonName": "Lightning Web Component (LWC)",
    "orgBrowser": "Lightning Web Components",
    "cliType": "LightningComponentBundle",
    "folderPath": "lwc/<componentName>/",
    "cliCmd": "sf project retrieve start -m \"LightningComponentBundle\" -m \"ApexClass\" -m \"PermissionSet\" -m \"CustomLabel\" -m \"StaticResource\"",
    "related": [
      {
        "type": "ApexClass",
        "folder": "classes/",
        "note": "Apex controller or service invoked by the LWC.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "PermissionSet",
        "folder": "permissionsets/",
        "note": "Grants Apex class access and relevant object/field permissions.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "CustomLabel",
        "folder": "labels/",
        "note": "Custom Labels imported by the component.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "StaticResource",
        "folder": "staticresources/",
        "note": "Static resources imported by the component.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "LightningComponentBundle",
      "ApexClass",
      "PermissionSet",
      "CustomLabel",
      "StaticResource"
    ],
    "retrieveScopeNote": "Retrieves all members of the listed metadata types, not only components directly linked to the LWC. Dependencies are conditional."
  },
  {
    "id": "6",
    "category": "Code & UI",
    "commonName": "Apex Class",
    "orgBrowser": "Apex Classes",
    "cliType": "ApexClass",
    "folderPath": "classes/<ClassName>.cls",
    "cliCmd": "sf project retrieve start -m \"ApexClass\" -m \"PermissionSet\"",
    "related": [
      {
        "type": "PermissionSet",
        "folder": "permissionsets/",
        "note": "Relevant for Apex classes exposed to users through interfaces such as LWC, Aura, or custom API access.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "ApexClass",
      "PermissionSet"
    ],
    "retrieveScopeNote": "Retrieves all Apex Classes and Permission Sets in the retrieve scope. Permission Set class access is conditional."
  },
  {
    "id": "7",
    "category": "Code & UI",
    "commonName": "Apex Trigger",
    "orgBrowser": "Apex Triggers",
    "cliType": "ApexTrigger",
    "folderPath": "triggers/<TriggerName>.trigger",
    "cliCmd": "sf project retrieve start -m \"ApexTrigger\" -m \"ApexClass\"",
    "related": [
      {
        "type": "ApexClass",
        "folder": "classes/",
        "note": "Trigger handler classes and related business logic.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "ApexClass",
        "folder": "classes/",
        "note": "Test classes required for deployment to production, where applicable.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "ApexTrigger",
      "ApexClass"
    ],
    "retrieveScopeNote": "Retrieves all Apex Triggers and Apex Classes in the retrieve scope. It does not automatically identify only the classes associated with a particular trigger."
  },
    {
    "id": "8",
    "category": "Automation",
    "commonName": "Flow (Record-Triggered / Screen)",
    "orgBrowser": "Flows",
    "cliType": "Flow",
    "folderPath": "flows/<Flow_API_Name>.flow-meta.xml",
    "cliCmd": "sf project retrieve start -m \"Flow\" -m \"ApexClass\" -m \"WorkflowAlert\" -m \"CustomNotificationType\" -m \"FlowTest\"",
    "related": [
      {
        "type": "ApexClass",
        "folder": "classes/",
        "note": "Invocable Apex methods called from the Flow.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "WorkflowAlert",
        "folder": "workflowAlerts/",
        "note": "Email Alerts referenced by Flow actions, if applicable.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "CustomNotificationType",
        "folder": "notificationtypes/",
        "note": "Custom notification types used by Flow actions.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "FlowTest",
        "folder": "flowtests/",
        "note": "Declarative Flow tests, where applicable.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "Flow",
      "ApexClass",
      "WorkflowAlert",
      "CustomNotificationType",
      "FlowTest"
    ],
    "retrieveScopeNote": "Retrieves all members of the listed metadata types. Related components are conditional and are not automatically filtered to only those referenced by a particular Flow."
  },
  {
    "id": "9",
    "category": "Data Model",
    "commonName": "Custom Metadata Type (CMDT)",
    "orgBrowser": "Custom Metadata Types",
    "cliType": "CustomObject / CustomMetadata",
    "folderPath": "objects/<Name__mdt>/ & customMetadata/<Type>.<Record>.md-meta.xml",
    "cliCmd": "sf project retrieve start -m \"CustomObject\" -m \"CustomMetadata\" -m \"Layout\"",
    "related": [
      {
        "type": "Layout",
        "folder": "layouts/",
        "note": "Page layout for the Custom Metadata Type, if used.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "CustomObject",
      "CustomMetadata",
      "Layout"
    ],
    "retrieveScopeNote": "CustomObject retrieves the Custom Metadata Type definition, while CustomMetadata retrieves its records. This command retrieves all members of those types within the retrieve scope."
  },
  {
    "id": "10",
    "category": "Integrations",
    "commonName": "Platform Event",
    "orgBrowser": "Platform Events",
    "cliType": "CustomObject",
    "folderPath": "objects/<Event__e>/<Event__e>.object-meta.xml",
    "cliCmd": "sf project retrieve start -m \"CustomObject\" -m \"ApexTrigger\" -m \"PermissionSet\"",
    "related": [
      {
        "type": "ApexTrigger",
        "folder": "triggers/",
        "note": "Apex trigger subscribing to the event, if applicable.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "PermissionSet",
        "folder": "permissionsets/",
        "note": "Grants relevant Platform Event permissions, including event access where applicable.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "CustomObject",
      "ApexTrigger",
      "PermissionSet"
    ],
    "retrieveScopeNote": "Platform Events are represented by CustomObject metadata. This command retrieves all CustomObjects, ApexTriggers and PermissionSets in the retrieve scope, not only the event-related ones."
  },
  {
    "id": "11",
    "category": "Integrations",
    "commonName": "Connected App",
    "orgBrowser": "Connected Apps",
    "cliType": "ConnectedApp",
    "folderPath": "connectedApps/<Name>.connectedApp-meta.xml",
    "cliCmd": "sf project retrieve start -m \"ConnectedApp\" -m \"PermissionSet\" -m \"Certificate\"",
    "related": [
      {
        "type": "PermissionSet",
        "folder": "permissionsets/",
        "note": "Permission Set configuration relevant to Connected App access or policies, where applicable.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "Certificate",
        "folder": "certs/",
        "note": "Certificate used by JWT Bearer authentication, if applicable.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "ConnectedApp",
      "PermissionSet",
      "Certificate"
    ],
    "retrieveScopeNote": "Retrieves all ConnectedApps, PermissionSets and Certificates in the retrieve scope. Dependencies are conditional; retrieving a PermissionSet does not automatically establish a Connected App dependency."
  },
  {
    "id": "12",
    "category": "Experience Cloud",
    "commonName": "Experience Cloud Site (LWR / Aura)",
    "orgBrowser": "Digital Experiences / Networks",
    "cliType": "ExperienceBundle / Network",
    "folderPath": "experiences/ & networks/",
    "cliCmd": "sf project retrieve start -m \"ExperienceBundle\" -m \"Network\" -m \"CustomSite\" -m \"NavigationMenu\"",
    "related": [
      {
        "type": "CustomSite",
        "folder": "sites/",
        "note": "Legacy or associated Site configuration, where applicable.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "NavigationMenu",
        "folder": "navigationMenus/",
        "note": "Navigation menu associated with the Experience site, where applicable.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "ExperienceBundle",
      "Network",
      "CustomSite",
      "NavigationMenu"
    ],
    "retrieveScopeNote": "Retrieves all members of the listed metadata types. ExperienceBundle and Network are distinct metadata components; related types are conditional."
  },
  {
    "id": "13",
    "category": "Security",
    "commonName": "Permission Set & Permission Set Group",
    "orgBrowser": "Permission Sets / Permission Set Groups",
    "cliType": "PermissionSet / PermissionSetGroup",
    "folderPath": "permissionsets/ & permissionSetGroups/",
    "cliCmd": "sf project retrieve start -m \"PermissionSet\" -m \"PermissionSetGroup\"",
    "related": [],
    "retrieveTypes": [
      "PermissionSet",
      "PermissionSetGroup"
    ],
    "retrieveScopeNote": "Retrieves all Permission Sets and Permission Set Groups in the retrieve scope. Permission Set Groups reference Permission Sets, but retrieving both types does not automatically filter the components by their relationships."
  },
  {
    "id": "14",
    "category": "Security",
    "commonName": "Sharing Rules",
    "orgBrowser": "Sharing Rules",
    "cliType": "SharingRules",
    "folderPath": "sharingRules/<Object>.sharingRules-meta.xml",
    "cliCmd": "sf project retrieve start -m \"SharingRules\" -m \"Group\" -m \"Role\"",
    "related": [
      {
        "type": "Group",
        "folder": "groups/",
        "note": "Public Groups referenced in sharing rules, where applicable.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "Role",
        "folder": "roles/",
        "note": "Roles referenced by sharing rules, where applicable.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "SharingRules",
      "Group",
      "Role"
    ],
    "retrieveScopeNote": "Retrieves all SharingRules, Groups and Roles in the retrieve scope. Referenced Groups and Roles are conditional."
  },
    {
    "id": "15",
    "category": "Automation",
    "commonName": "Approval Process",
    "orgBrowser": "Approval Processes",
    "cliType": "ApprovalProcess",
    "folderPath": "approvalProcesses/<Object>.approvalProcess-meta.xml",
    "cliCmd": "sf project retrieve start -m \"ApprovalProcess\" -m \"EmailTemplate\" -m \"Queue\"",
    "related": [
      {
        "type": "EmailTemplate",
        "folder": "email/",
        "note": "Email templates used by approval process actions, where applicable.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "Queue",
        "folder": "queues/",
        "note": "Queue used as an approver, where applicable.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "ApprovalProcess",
      "EmailTemplate",
      "Queue"
    ],
    "retrieveScopeNote": "Retrieves all Approval Processes, Email Templates and Queues in the retrieve scope. Related components are conditional."
  },
  {
    "id": "16",
    "category": "Automation",
    "commonName": "Lead & Case Assignment Rules",
    "orgBrowser": "Assignment Rules",
    "cliType": "AssignmentRules",
    "folderPath": "assignmentRules/<Lead|Case>.assignmentRules-meta.xml",
    "cliCmd": "sf project retrieve start -m \"AssignmentRules\" -m \"Queue\"",
    "related": [
      {
        "type": "Queue",
        "folder": "queues/",
        "note": "Queues referenced as rule entry owners, where applicable.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "AssignmentRules",
      "Queue"
    ],
    "retrieveScopeNote": "Retrieves all Assignment Rules and Queues in the retrieve scope. Referenced Queues are conditional."
  },
  {
    "id": "17",
    "category": "Reports & Analytics",
    "commonName": "Reports & Dashboards",
    "orgBrowser": "Reports / Dashboards",
    "cliType": "Report / Dashboard",
    "folderPath": "reports/ & dashboards/",
    "cliCmd": "sf project retrieve start -m \"Report\" -m \"Dashboard\" -m \"ReportType\"",
    "related": [
      {
        "type": "ReportType",
        "folder": "reportTypes/",
        "note": "Custom Report Types used by reports, where applicable.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "Report",
      "Dashboard",
      "ReportType"
    ],
    "retrieveScopeNote": "Retrieves all Reports, Dashboards and Custom Report Types in the retrieve scope. Folder-based metadata and report dependencies may need separate handling."
  },
  {
    "id": "18",
    "category": "Integrations",
    "commonName": "CSP Trusted Sites & CORS",
    "orgBrowser": "CSP Trusted Sites / CORS",
    "cliType": "CspTrustedSite / CorsWhitelistOrigin",
    "folderPath": "cspTrustedSites/ & corsWhitelistOrigins/",
    "cliCmd": "sf project retrieve start -m \"CspTrustedSite\" -m \"CorsWhitelistOrigin\"",
    "related": [],
    "retrieveTypes": [
      "CspTrustedSite",
      "CorsWhitelistOrigin"
    ],
    "retrieveScopeNote": "Retrieves all CSP Trusted Sites and CORS whitelist origins in the retrieve scope. These are separate configurations."
  },
  {
    "id": "19",
    "category": "Integrations",
    "commonName": "Agentforce Agent & Prompt Template",
    "orgBrowser": "Prompt Templates / Agentforce",
    "cliType": "GenAiPromptTemplate / Bot",
    "folderPath": "genAiPromptTemplates/ & bots/",
    "cliCmd": "sf project retrieve start -m \"GenAiPromptTemplate\" -m \"Bot\" -m \"GenAiPlugin\" -m \"GenAiFunction\" -m \"ApexClass\"",
    "related": [
      {
        "type": "GenAiPlugin",
        "folder": "genAiPlugins/",
        "note": "Agentforce topic or plugin configuration, where applicable.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "GenAiFunction",
        "folder": "genAiFunctions/",
        "note": "Agent action configuration, where applicable.",
        "dependency": "Related / Conditional"
      },
      {
        "type": "ApexClass",
        "folder": "classes/",
        "note": "Apex class used by an agent action, where applicable.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "GenAiPromptTemplate",
      "Bot",
      "GenAiPlugin",
      "GenAiFunction",
      "ApexClass"
    ],
    "retrieveScopeNote": "Agentforce metadata availability and types vary by Salesforce release and implementation. Retrieves all members of the listed types in the retrieve scope."
  },
  {
    "id": "20",
    "category": "Code & UI",
    "commonName": "OmniStudio (FlexCard / OmniScript / Integration Procedure / Data Mapper)",
    "orgBrowser": "OmniStudio",
    "cliType": "OmniUiCard / OmniScript / OmniIntegrationProcedure / OmniDataTransform",
    "folderPath": "omniUiCard/ & omniScripts/ & omniIntegrationProcedures/ & omniDataTransforms/",
    "cliCmd": "sf project retrieve start -m \"OmniUiCard\" -m \"OmniScript\" -m \"OmniIntegrationProcedure\" -m \"OmniDataTransform\"",
    "related": [
      {
        "type": "OmniDataTransform",
        "folder": "omniDataTransforms/",
        "note": "Data Mapper used for JSON or Salesforce data mapping, where applicable.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "OmniUiCard",
      "OmniScript",
      "OmniIntegrationProcedure",
      "OmniDataTransform"
    ],
    "retrieveScopeNote": "OmniStudio metadata availability and packaging may vary by org. Retrieves all members of the listed metadata types."
  },
  {
    "id": "21",
    "category": "Code & UI",
    "commonName": "Custom Labels & Translations",
    "orgBrowser": "Custom Labels",
    "cliType": "CustomLabel / Translations",
    "folderPath": "labels/ & translations/",
    "cliCmd": "sf project retrieve start -m \"CustomLabel\" -m \"Translations\"",
    "related": [
      {
        "type": "Translations",
        "folder": "translations/",
        "note": "Translations for supported metadata and labels, where applicable.",
        "dependency": "Related / Conditional"
      }
    ],
    "retrieveTypes": [
      "CustomLabel",
      "Translations"
    ],
    "retrieveScopeNote": "Retrieves all Custom Labels and Translations in the retrieve scope. Translation metadata is conditional on org configuration and usage."
  },
    {
    "id": "22",
    "category": "Security",
    "commonName": "Profiles",
    "orgBrowser": "Profiles",
    "cliType": "Profile",
    "folderPath": "profiles/",
    "cliCmd": "sf project retrieve start -m \"Profile\" -m \"PermissionSet\" -m \"PermissionSetGroup\"",
    "related": [
      {"type":"PermissionSet","folder":"permissionsets/","note":"Permission Sets can supplement profile access and are retrieved separately.","dependency":"Related / Conditional"},
      {"type":"PermissionSetGroup","folder":"permissionsetgroups/","note":"Permission Set Groups bundle permission sets and are retrieved separately.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Profile","PermissionSet","PermissionSetGroup"],
    "retrieveScopeNote": "Retrieves Profiles, Permission Sets and Permission Set Groups within the retrieve scope. Profile references to other metadata may require additional components."
  },
  {
    "id": "23",
    "category": "Security",
    "commonName": "Roles",
    "orgBrowser": "Roles",
    "cliType": "Role",
    "folderPath": "roles/",
    "cliCmd": "sf project retrieve start -m \"Role\" -m \"Group\"",
    "related": [
      {"type":"Group","folder":"groups/","note":"Public groups may be used in role-based sharing configurations.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Role","Group"],
    "retrieveScopeNote": "Retrieves Roles and Groups within the retrieve scope. Groups are separate metadata and may have references to other sharing components."
  },
  {
    "id": "24",
    "category": "Security",
    "commonName": "Public Groups",
    "orgBrowser": "Public Groups",
    "cliType": "Group",
    "folderPath": "groups/",
    "cliCmd": "sf project retrieve start -m \"Group\" -m \"Role\"",
    "related": [
      {"type":"Role","folder":"roles/","note":"Roles may be referenced as members of public groups.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Group","Role"],
    "retrieveScopeNote": "Retrieves Groups and Roles within the retrieve scope. Group membership references may depend on other org metadata."
  },
  {
    "id": "25",
    "category": "Security",
    "commonName": "Sharing Settings",
    "orgBrowser": "Sharing Settings",
    "cliType": "SharingSettings",
    "folderPath": "sharingSettings/",
    "cliCmd": "sf project retrieve start -m \"SharingSettings\" -m \"CustomObject\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Object-level sharing configuration applies to objects defined in CustomObject metadata.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["SharingSettings","CustomObject"],
    "retrieveScopeNote": "Retrieves Sharing Settings and Custom Objects within the retrieve scope. Sharing settings cover org-wide defaults and related object sharing configuration."
  },
  {
    "id": "26",
    "category": "Security",
    "commonName": "Restriction Rules",
    "orgBrowser": "Restriction Rules",
    "cliType": "RestrictionRule",
    "folderPath": "objects/<Object>/restrictionRules/",
    "cliCmd": "sf project retrieve start -m \"RestrictionRule\" -m \"CustomObject\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Restriction Rules are associated with supported objects.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["RestrictionRule","CustomObject"],
    "retrieveScopeNote": "Retrieves Restriction Rules and Custom Objects in the retrieve scope. Restriction Rules are supported only for applicable objects."
  },
  {
    "id": "27",
    "category": "Security",
    "commonName": "Muting Permission Sets",
    "orgBrowser": "Permission Set Groups",
    "cliType": "MutingPermissionSet",
    "folderPath": "mutingpermissionsets/",
    "cliCmd": "sf project retrieve start -m \"MutingPermissionSet\" -m \"PermissionSetGroup\"",
    "related": [
      {"type":"PermissionSetGroup","folder":"permissionSetGroups/","note":"Muting Permission Sets are associated with Permission Set Groups.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["MutingPermissionSet","PermissionSetGroup"],
    "retrieveScopeNote": "Retrieves Muting Permission Sets and Permission Set Groups within the retrieve scope."
  },
  {
    "id": "28",
    "category": "Security",
    "commonName": "Custom Permissions",
    "orgBrowser": "Custom Permissions",
    "cliType": "CustomPermission",
    "folderPath": "customPermissions/",
    "cliCmd": "sf project retrieve start -m \"CustomPermission\" -m \"PermissionSet\" -m \"Profile\"",
    "related": [
      {"type":"PermissionSet","folder":"permissionsets/","note":"Custom Permissions can be granted through Permission Sets.","dependency":"Related / Conditional"},
      {"type":"Profile","folder":"profiles/","note":"Custom Permissions may also be granted through Profiles.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["CustomPermission","PermissionSet","Profile"],
    "retrieveScopeNote": "Retrieves Custom Permissions, Permission Sets and Profiles within the retrieve scope. Permission grants are maintained separately."
  },
    {
    "id": "29",
    "category": "Security",
    "commonName": "User Access Policies",
    "orgBrowser": "User Access Policies",
    "cliType": "UserAccessPolicy",
    "folderPath": "userAccessPolicies/",
    "cliCmd": "sf project retrieve start -m \"UserAccessPolicy\" -m \"PermissionSet\" -m \"Profile\"",
    "related": [
      {"type":"PermissionSet","folder":"permissionsets/","note":"Permission assignments and access configuration may relate to user access policies.","dependency":"Related / Conditional"},
      {"type":"Profile","folder":"profiles/","note":"Profiles define baseline user permissions and access.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["UserAccessPolicy","PermissionSet","Profile"],
    "retrieveScopeNote": "User Access Policies availability depends on Salesforce release and org features. Verify support for the metadata type in your org."
  },
  {
    "id": "30",
    "category": "Data & Schema",
    "commonName": "Global Value Sets",
    "orgBrowser": "Global Value Sets",
    "cliType": "GlobalValueSet",
    "folderPath": "globalValueSets/",
    "cliCmd": "sf project retrieve start -m \"GlobalValueSet\" -m \"CustomField\" -m \"CustomObject\"",
    "related": [
      {"type":"CustomField","folder":"objects/<Object>/fields/","note":"Picklist fields may reference Global Value Sets.","dependency":"Related / Conditional"},
      {"type":"CustomObject","folder":"objects/","note":"Objects contain picklist fields that can reference Global Value Sets.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["GlobalValueSet","CustomField","CustomObject"],
    "retrieveScopeNote": "Retrieves Global Value Sets, Custom Fields and Custom Objects within the retrieve scope. Global Value Sets are referenced by picklist fields."
  },
  {
    "id": "31",
    "category": "Data & Schema",
    "commonName": "Standard Value Sets",
    "orgBrowser": "Standard Value Sets",
    "cliType": "StandardValueSet",
    "folderPath": "standardValueSets/",
    "cliCmd": "sf project retrieve start -m \"StandardValueSet\"",
    "related": [],
    "retrieveTypes": ["StandardValueSet"],
    "retrieveScopeNote": "Retrieves Standard Value Sets within the retrieve scope. Standard Value Sets are available only for supported standard picklist fields."
  },
  {
    "id": "32",
    "category": "Data & Schema",
    "commonName": "Custom Indexes",
    "orgBrowser": "Custom Indexes",
    "cliType": "CustomIndex",
    "folderPath": "indexes/",
    "cliCmd": "sf project retrieve start -m \"CustomIndex\" -m \"CustomObject\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Custom Index definitions are associated with object fields.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["CustomIndex","CustomObject"],
    "retrieveScopeNote": "Retrieves Custom Indexes and Custom Objects within the retrieve scope. Custom Index metadata support depends on the index definition."
  },
  {
    "id": "33",
    "category": "Data & Schema",
    "commonName": "External Objects",
    "orgBrowser": "External Objects",
    "cliType": "CustomObject",
    "folderPath": "objects/<ExternalObject>/",
    "cliCmd": "sf project retrieve start -m \"CustomObject\" -m \"ExternalDataSource\" -m \"NamedCredential\"",
    "related": [
      {"type":"ExternalDataSource","folder":"externalDataSources/","note":"External Objects may reference an External Data Source.","dependency":"Related / Conditional"},
      {"type":"NamedCredential","folder":"namedCredentials/","note":"External data connections may use Named Credentials for authentication.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["CustomObject","ExternalDataSource","NamedCredential"],
    "retrieveScopeNote": "Retrieves Custom Objects, External Data Sources and Named Credentials within the retrieve scope. External Object connection configuration can vary."
  },
  {
    "id": "34",
    "category": "Data & Schema",
    "commonName": "External Data Sources",
    "orgBrowser": "External Data Sources",
    "cliType": "ExternalDataSource",
    "folderPath": "externalDataSources/",
    "cliCmd": "sf project retrieve start -m \"ExternalDataSource\" -m \"NamedCredential\" -m \"CustomObject\"",
    "related": [
      {"type":"NamedCredential","folder":"namedCredentials/","note":"External Data Sources may use Named Credentials for authentication.","dependency":"Related / Conditional"},
      {"type":"CustomObject","folder":"objects/","note":"External Objects may be associated with External Data Sources.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["ExternalDataSource","NamedCredential","CustomObject"],
    "retrieveScopeNote": "Retrieves External Data Sources, Named Credentials and Custom Objects within the retrieve scope. Referenced External Objects are conditional."
  },
    {
    "id": "35",
    "category": "Data & Schema",
    "commonName": "Field Sets",
    "orgBrowser": "Field Sets",
    "cliType": "FieldSet",
    "folderPath": "objects/<Object>/fieldSets/",
    "cliCmd": "sf project retrieve start -m \"FieldSet\" -m \"CustomObject\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Field Sets are defined within object metadata.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["FieldSet","CustomObject"],
    "retrieveScopeNote": "Retrieves Field Sets and Custom Objects within the retrieve scope. Field Sets are defined on individual objects."
  },
  {
    "id": "36",
    "category": "Data & Schema",
    "commonName": "Compact Layouts",
    "orgBrowser": "Compact Layouts",
    "cliType": "CompactLayout",
    "folderPath": "objects/<Object>/compactLayouts/",
    "cliCmd": "sf project retrieve start -m \"CompactLayout\" -m \"CustomObject\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Compact Layouts are defined on individual objects.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["CompactLayout","CustomObject"],
    "retrieveScopeNote": "Retrieves Compact Layouts and Custom Objects within the retrieve scope."
  },
  {
    "id": "37",
    "category": "Data & Schema",
    "commonName": "List Views",
    "orgBrowser": "List Views",
    "cliType": "ListView",
    "folderPath": "objects/<Object>/listViews/",
    "cliCmd": "sf project retrieve start -m \"ListView\" -m \"CustomObject\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"List Views are associated with objects.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["ListView","CustomObject"],
    "retrieveScopeNote": "Retrieves List Views and Custom Objects within the retrieve scope. List Views are associated with specific objects."
  },
  {
    "id": "38",
    "category": "Data & Schema",
    "commonName": "Record Types",
    "orgBrowser": "Record Types",
    "cliType": "RecordType",
    "folderPath": "objects/<Object>/recordTypes/",
    "cliCmd": "sf project retrieve start -m \"RecordType\" -m \"CustomObject\" -m \"GlobalValueSet\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Record Types are defined within object metadata.","dependency":"Related / Conditional"},
      {"type":"GlobalValueSet","folder":"globalValueSets/","note":"Record Type picklist configuration may reference Global Value Sets.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["RecordType","CustomObject","GlobalValueSet"],
    "retrieveScopeNote": "Retrieves Record Types, Custom Objects and Global Value Sets within the retrieve scope."
  },
  {
    "id": "39",
    "category": "Data & Schema",
    "commonName": "Business Processes",
    "orgBrowser": "Business Processes",
    "cliType": "BusinessProcess",
    "folderPath": "objects/<Object>/businessProcesses/",
    "cliCmd": "sf project retrieve start -m \"BusinessProcess\" -m \"CustomObject\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Business Processes are defined within supported object metadata.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["BusinessProcess","CustomObject"],
    "retrieveScopeNote": "Retrieves Business Processes and Custom Objects within the retrieve scope. Business Processes are supported on specific objects."
  },
  {
    "id": "40",
    "category": "Data & Schema",
    "commonName": "Layouts",
    "orgBrowser": "Page Layouts",
    "cliType": "Layout",
    "folderPath": "layouts/",
    "cliCmd": "sf project retrieve start -m \"Layout\" -m \"CustomObject\" -m \"RecordType\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Layouts are associated with objects.","dependency":"Related / Conditional"},
      {"type":"RecordType","folder":"objects/<Object>/recordTypes/","note":"Layouts may be assigned to Record Types.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Layout","CustomObject","RecordType"],
    "retrieveScopeNote": "Retrieves all Layouts, Custom Objects and Record Types within the retrieve scope. Layout assignments may depend on profiles and record types."
  },
    {
    "id": "41",
    "category": "Code & UI",
    "commonName": "Tabs",
    "orgBrowser": "Tabs",
    "cliType": "CustomTab",
    "folderPath": "tabs/",
    "cliCmd": "sf project retrieve start -m \"CustomTab\" -m \"CustomObject\" -m \"LightningComponentBundle\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Custom Object tabs may reference custom objects.","dependency":"Related / Conditional"},
      {"type":"LightningComponentBundle","folder":"lwc/","note":"Tabs may expose Lightning components through supported configurations.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["CustomTab","CustomObject","LightningComponentBundle"],
    "retrieveScopeNote": "Retrieves Custom Tabs, Custom Objects and Lightning Component Bundles within the retrieve scope."
  },
  {
    "id": "42",
    "category": "Code & UI",
    "commonName": "Lightning App",
    "orgBrowser": "Lightning Apps",
    "cliType": "CustomApplication",
    "folderPath": "applications/",
    "cliCmd": "sf project retrieve start -m \"CustomApplication\" -m \"CustomTab\" -m \"FlexiPage\"",
    "related": [
      {"type":"CustomTab","folder":"tabs/","note":"Custom tabs can be included in app navigation.","dependency":"Related / Conditional"},
      {"type":"FlexiPage","folder":"flexipages/","note":"Lightning Pages may be referenced by supported app configurations.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["CustomApplication","CustomTab","FlexiPage"],
    "retrieveScopeNote": "Retrieves Custom Applications, Custom Tabs and FlexiPages within the retrieve scope. App navigation references may be conditional."
  },
  {
    "id": "43",
    "category": "Code & UI",
    "commonName": "Lightning Record Pages",
    "orgBrowser": "Lightning Pages",
    "cliType": "FlexiPage",
    "folderPath": "flexipages/",
    "cliCmd": "sf project retrieve start -m \"FlexiPage\" -m \"CustomObject\" -m \"LightningComponentBundle\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Record Pages can be associated with objects.","dependency":"Related / Conditional"},
      {"type":"LightningComponentBundle","folder":"lwc/","note":"Lightning Record Pages may contain Lightning Web Components.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["FlexiPage","CustomObject","LightningComponentBundle"],
    "retrieveScopeNote": "Retrieves FlexiPages, Custom Objects and Lightning Component Bundles within the retrieve scope. Component references are conditional."
  },
  {
    "id": "44",
    "category": "Code & UI",
    "commonName": "Aura Components",
    "orgBrowser": "Aura Components",
    "cliType": "AuraDefinitionBundle",
    "folderPath": "aura/",
    "cliCmd": "sf project retrieve start -m \"AuraDefinitionBundle\" -m \"ApexClass\" -m \"CustomLabel\" -m \"StaticResource\"",
    "related": [
      {"type":"ApexClass","folder":"classes/","note":"Aura components may invoke Apex controllers.","dependency":"Related / Conditional"},
      {"type":"CustomLabel","folder":"labels/","note":"Aura components may reference Custom Labels.","dependency":"Related / Conditional"},
      {"type":"StaticResource","folder":"staticresources/","note":"Aura components may reference Static Resources.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["AuraDefinitionBundle","ApexClass","CustomLabel","StaticResource"],
    "retrieveScopeNote": "Retrieves Aura Bundles, Apex Classes, Custom Labels and Static Resources within the retrieve scope. Dependencies are conditional."
  },
  {
    "id": "45",
    "category": "Code & UI",
    "commonName": "Visualforce Pages & Components",
    "orgBrowser": "Visualforce Pages / Components",
    "cliType": "ApexPage / ApexComponent",
    "folderPath": "pages/ & components/",
    "cliCmd": "sf project retrieve start -m \"ApexPage\" -m \"ApexComponent\" -m \"ApexClass\" -m \"StaticResource\"",
    "related": [
      {"type":"ApexClass","folder":"classes/","note":"Visualforce pages or components may use Apex controllers or extensions.","dependency":"Related / Conditional"},
      {"type":"StaticResource","folder":"staticresources/","note":"Visualforce pages or components may reference Static Resources.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["ApexPage","ApexComponent","ApexClass","StaticResource"],
    "retrieveScopeNote": "Retrieves Visualforce Pages, Visualforce Components, Apex Classes and Static Resources within the retrieve scope. Controller and resource references are conditional."
  },
  {
    "id": "46",
    "category": "Code & UI",
    "commonName": "Static Resources",
    "orgBrowser": "Static Resources",
    "cliType": "StaticResource",
    "folderPath": "staticresources/",
    "cliCmd": "sf project retrieve start -m \"StaticResource\" -m \"ApexPage\" -m \"AuraDefinitionBundle\" -m \"LightningComponentBundle\"",
    "related": [
      {"type":"ApexPage","folder":"pages/","note":"Visualforce pages may reference Static Resources.","dependency":"Related / Conditional"},
      {"type":"AuraDefinitionBundle","folder":"aura/","note":"Aura bundles may reference Static Resources.","dependency":"Related / Conditional"},
      {"type":"LightningComponentBundle","folder":"lwc/","note":"Lightning Web Components may reference Static Resources.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["StaticResource","ApexPage","AuraDefinitionBundle","LightningComponentBundle"],
    "retrieveScopeNote": "Retrieves Static Resources and related UI component metadata types within the retrieve scope. Referencing components are conditional."
  },
  {
    "id": "47",
    "category": "Code & UI",
    "commonName": "Custom Web Links",
    "orgBrowser": "Web Links",
    "cliType": "CustomObject",
    "folderPath": "objects/<Object>/webLinks/",
    "cliCmd": "sf project retrieve start -m \"CustomObject\" -m \"Layout\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Custom Web Links are object-level metadata and are included within object metadata.","dependency":"Related / Conditional"},
      {"type":"Layout","folder":"layouts/","note":"Web Links may be exposed through supported Page Layout configurations.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["CustomObject","Layout"],
    "retrieveScopeNote": "Retrieves Custom Objects and Layouts within the retrieve scope. Custom Web Links are represented within object metadata rather than as an independent metadata type."
  },
    {
    "id": "48",
    "category": "Automation",
    "commonName": "Workflow Rules",
    "orgBrowser": "Workflow Rules",
    "cliType": "Workflow",
    "folderPath": "workflows/<Object>.workflow-meta.xml",
    "cliCmd": "sf project retrieve start -m \"Workflow\" -m \"CustomObject\" -m \"EmailTemplate\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Workflow Rules and field updates are defined in object-level Workflow metadata.","dependency":"Related / Conditional"},
      {"type":"EmailTemplate","folder":"email/","note":"Workflow email alerts may reference Email Templates.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Workflow","CustomObject","EmailTemplate"],
    "retrieveScopeNote": "Retrieves Workflow metadata, Custom Objects and Email Templates within the retrieve scope. Workflow metadata includes supported rules, alerts, field updates and outbound messages."
  },
  {
    "id": "49",
    "category": "Automation",
    "commonName": "Email Alerts",
    "orgBrowser": "Workflow Email Alerts",
    "cliType": "Workflow",
    "folderPath": "workflows/<Object>.workflow-meta.xml",
    "cliCmd": "sf project retrieve start -m \"Workflow\" -m \"EmailTemplate\" -m \"CustomObject\"",
    "related": [
      {"type":"EmailTemplate","folder":"email/","note":"Email Alerts reference Email Templates.","dependency":"Related / Conditional"},
      {"type":"CustomObject","folder":"objects/","note":"Email Alerts are defined within object Workflow metadata.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Workflow","EmailTemplate","CustomObject"],
    "retrieveScopeNote": "Email Alerts are components within Workflow metadata rather than an independent metadata type. Retrieves Workflow metadata, Email Templates and Custom Objects in the retrieve scope."
  },
  {
    "id": "50",
    "category": "Automation",
    "commonName": "Field Updates",
    "orgBrowser": "Workflow Field Updates",
    "cliType": "Workflow",
    "folderPath": "workflows/<Object>.workflow-meta.xml",
    "cliCmd": "sf project retrieve start -m \"Workflow\" -m \"CustomObject\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Field Updates are components within object Workflow metadata.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Workflow","CustomObject"],
    "retrieveScopeNote": "Field Updates are components within Workflow metadata rather than an independent metadata type. Retrieves Workflow metadata and Custom Objects in the retrieve scope."
  },
  {
    "id": "51",
    "category": "Automation",
    "commonName": "Outbound Messages",
    "orgBrowser": "Outbound Messages",
    "cliType": "Workflow",
    "folderPath": "workflows/<Object>.workflow-meta.xml",
    "cliCmd": "sf project retrieve start -m \"Workflow\" -m \"CustomObject\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Outbound Messages are defined within object Workflow metadata.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Workflow","CustomObject"],
    "retrieveScopeNote": "Outbound Messages are components within Workflow metadata rather than an independent metadata type. Retrieves Workflow metadata and Custom Objects in the retrieve scope."
  },
  {
    "id": "52",
    "category": "Automation",
    "commonName": "Workflow Tasks",
    "orgBrowser": "Workflow Tasks",
    "cliType": "Workflow",
    "folderPath": "workflows/<Object>.workflow-meta.xml",
    "cliCmd": "sf project retrieve start -m \"Workflow\" -m \"CustomObject\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Workflow Tasks are defined within object Workflow metadata.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Workflow","CustomObject"],
    "retrieveScopeNote": "Workflow Tasks are components within Workflow metadata rather than an independent metadata type. Retrieves Workflow metadata and Custom Objects in the retrieve scope."
  },
    {
    "id": "53",
    "category": "Automation",
    "commonName": "Escalation Rules",
    "orgBrowser": "Escalation Rules",
    "cliType": "EscalationRules",
    "folderPath": "escalationRules/",
    "cliCmd": "sf project retrieve start -m \"EscalationRules\" -m \"CustomObject\" -m \"EmailTemplate\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Escalation Rules are configured for supported objects, such as Case.","dependency":"Related / Conditional"},
      {"type":"EmailTemplate","folder":"email/","note":"Escalation actions may reference Email Templates.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["EscalationRules","CustomObject","EmailTemplate"],
    "retrieveScopeNote": "Retrieves Escalation Rules, Custom Objects and Email Templates within the retrieve scope. Escalation Rules are primarily associated with Case management."
  },
  {
    "id": "54",
    "category": "Automation",
    "commonName": "Entitlement Processes",
    "orgBrowser": "Entitlement Processes",
    "cliType": "EntitlementProcess",
    "folderPath": "entitlementProcesses/",
    "cliCmd": "sf project retrieve start -m \"EntitlementProcess\" -m \"EntitlementTemplate\" -m \"MilestoneType\" -m \"CustomObject\"",
    "related": [
      {"type":"EntitlementTemplate","folder":"entitlementTemplates/","note":"Entitlement Processes may use Entitlement Templates.","dependency":"Related / Conditional"},
      {"type":"MilestoneType","folder":"milestoneTypes/","note":"Milestone Types can be associated with Entitlement Processes.","dependency":"Related / Conditional"},
      {"type":"CustomObject","folder":"objects/","note":"Entitlement configuration may reference supported objects.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["EntitlementProcess","EntitlementTemplate","MilestoneType","CustomObject"],
    "retrieveScopeNote": "Retrieves Entitlement Processes, Entitlement Templates, Milestone Types and Custom Objects within the retrieve scope. Related components are conditional."
  },
  {
    "id": "55",
    "category": "Automation",
    "commonName": "Entitlement Templates",
    "orgBrowser": "Entitlement Templates",
    "cliType": "EntitlementTemplate",
    "folderPath": "entitlementTemplates/",
    "cliCmd": "sf project retrieve start -m \"EntitlementTemplate\" -m \"EntitlementProcess\" -m \"MilestoneType\"",
    "related": [
      {"type":"EntitlementProcess","folder":"entitlementProcesses/","note":"Entitlement Templates may be used by Entitlement Processes.","dependency":"Related / Conditional"},
      {"type":"MilestoneType","folder":"milestoneTypes/","note":"Milestone configuration may be related to entitlement processing.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["EntitlementTemplate","EntitlementProcess","MilestoneType"],
    "retrieveScopeNote": "Retrieves Entitlement Templates, Entitlement Processes and Milestone Types within the retrieve scope."
  },
  {
    "id": "56",
    "category": "Automation",
    "commonName": "Milestone Types",
    "orgBrowser": "Milestone Types",
    "cliType": "MilestoneType",
    "folderPath": "milestoneTypes/",
    "cliCmd": "sf project retrieve start -m \"MilestoneType\" -m \"EntitlementProcess\"",
    "related": [
      {"type":"EntitlementProcess","folder":"entitlementProcesses/","note":"Milestone Types can be referenced by Entitlement Processes.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["MilestoneType","EntitlementProcess"],
    "retrieveScopeNote": "Retrieves Milestone Types and Entitlement Processes within the retrieve scope."
  },
  {
    "id": "57",
    "category": "Automation",
    "commonName": "Scheduled Flows",
    "orgBrowser": "Flows",
    "cliType": "Flow",
    "folderPath": "flows/",
    "cliCmd": "sf project retrieve start -m \"Flow\" -m \"ApexClass\" -m \"CustomObject\"",
    "related": [
      {"type":"ApexClass","folder":"classes/","note":"Scheduled Flows may invoke Apex actions.","dependency":"Related / Conditional"},
      {"type":"CustomObject","folder":"objects/","note":"Scheduled Flows may reference object metadata.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Flow","ApexClass","CustomObject"],
    "retrieveScopeNote": "Scheduled Flows are represented as Flow metadata, not as a separate metadata type. Retrieves Flow, Apex Classes and Custom Objects within the retrieve scope."
  },
  {
    "id": "58",
    "category": "Automation",
    "commonName": "Flow Orchestration",
    "orgBrowser": "Flow Orchestrations",
    "cliType": "Flow",
    "folderPath": "flows/",
    "cliCmd": "sf project retrieve start -m \"Flow\" -m \"ApexClass\" -m \"CustomObject\"",
    "related": [
      {"type":"ApexClass","folder":"classes/","note":"Orchestration stages may invoke Apex actions.","dependency":"Related / Conditional"},
      {"type":"CustomObject","folder":"objects/","note":"Orchestrations may reference objects and records.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Flow","ApexClass","CustomObject"],
    "retrieveScopeNote": "Flow Orchestration configuration is represented through Flow metadata. Feature availability and component structure may vary by org and release."
  },
    {
    "id": "59",
    "category": "Automation",
    "commonName": "Process Builder",
    "orgBrowser": "Processes",
    "cliType": "Flow",
    "folderPath": "flows/",
    "cliCmd": "sf project retrieve start -m \"Flow\" -m \"ApexClass\" -m \"CustomObject\"",
    "related": [
      {"type":"ApexClass","folder":"classes/","note":"Processes migrated or associated with Flow actions may invoke Apex.","dependency":"Related / Conditional"},
      {"type":"CustomObject","folder":"objects/","note":"Process Builder processes are associated with records and objects.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Flow","ApexClass","CustomObject"],
    "retrieveScopeNote": "Process Builder processes are represented as Flow metadata. Retrieves Flow, Apex Classes and Custom Objects within the retrieve scope. Process Builder is legacy automation."
  },
  {
    "id": "60",
    "category": "Automation",
    "commonName": "Workflow",
    "orgBrowser": "Workflow",
    "cliType": "Workflow",
    "folderPath": "workflows/",
    "cliCmd": "sf project retrieve start -m \"Workflow\" -m \"CustomObject\" -m \"EmailTemplate\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Workflow metadata is associated with supported objects.","dependency":"Related / Conditional"},
      {"type":"EmailTemplate","folder":"email/","note":"Workflow email actions may reference Email Templates.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Workflow","CustomObject","EmailTemplate"],
    "retrieveScopeNote": "Retrieves Workflow metadata, Custom Objects and Email Templates within the retrieve scope. Workflow is legacy automation and Salesforce recommends Flow for new automation."
  },
  {
    "id": "61",
    "category": "Integrations",
    "commonName": "Remote Site Settings",
    "orgBrowser": "Remote Site Settings",
    "cliType": "RemoteSiteSetting",
    "folderPath": "remoteSiteSettings/",
    "cliCmd": "sf project retrieve start -m \"RemoteSiteSetting\" -m \"NamedCredential\"",
    "related": [
      {"type":"NamedCredential","folder":"namedCredentials/","note":"Named Credentials are the modern alternative for managing authenticated callouts and endpoints.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["RemoteSiteSetting","NamedCredential"],
    "retrieveScopeNote": "Retrieves Remote Site Settings and Named Credentials within the retrieve scope. Remote Site Settings are legacy endpoint configuration."
  },
  {
    "id": "62",
    "category": "Integrations",
    "commonName": "Certificates",
    "orgBrowser": "Certificates",
    "cliType": "Certificate",
    "folderPath": "certificates/",
    "cliCmd": "sf project retrieve start -m \"Certificate\" -m \"NamedCredential\"",
    "related": [
      {"type":"NamedCredential","folder":"namedCredentials/","note":"Named Credentials may reference certificates for authentication.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Certificate","NamedCredential"],
    "retrieveScopeNote": "Retrieves Certificate metadata and Named Credentials within the retrieve scope. Certificate private key material is not retrieved as ordinary metadata."
  },
  {
    "id": "63",
    "category": "Integrations",
    "commonName": "Custom Metadata Records",
    "orgBrowser": "Custom Metadata",
    "cliType": "CustomMetadata",
    "folderPath": "customMetadata/",
    "cliCmd": "sf project retrieve start -m \"CustomMetadata\" -m \"CustomObject\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Custom Metadata Records belong to a Custom Metadata Type defined through CustomObject metadata.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["CustomMetadata","CustomObject"],
    "retrieveScopeNote": "Retrieves Custom Metadata Records and Custom Metadata Type definitions within the retrieve scope. Records are associated with their Custom Metadata Type."
  },
    {
    "id": "64",
    "category": "Integrations",
    "commonName": "Email Services",
    "orgBrowser": "Email Services",
    "cliType": "EmailServicesFunction",
    "folderPath": "emailServices/",
    "cliCmd": "sf project retrieve start -m \"EmailServicesFunction\" -m \"ApexClass\"",
    "related": [
      {"type":"ApexClass","folder":"classes/","note":"Email Services use Apex classes to process inbound email.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["EmailServicesFunction","ApexClass"],
    "retrieveScopeNote": "Retrieves Email Services Functions and Apex Classes within the retrieve scope. The associated Apex implementation is conditional."
  },
  {
    "id": "65",
    "category": "Integrations",
    "commonName": "Email Templates",
    "orgBrowser": "Email Templates",
    "cliType": "EmailTemplate",
    "folderPath": "email/",
    "cliCmd": "sf project retrieve start -m \"EmailTemplate\" -m \"Folder\"",
    "related": [
      {"type":"Folder","folder":"email/","note":"Email Templates are organized into folders.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["EmailTemplate","Folder"],
    "retrieveScopeNote": "Retrieves Email Templates and their folder metadata within the retrieve scope."
  },
  {
    "id": "66",
    "category": "Integrations",
    "commonName": "Email",
    "orgBrowser": "Email Configuration",
    "cliType": "Settings",
    "folderPath": "settings/",
    "cliCmd": "sf project retrieve start -m \"Settings\"",
    "related": [],
    "retrieveTypes": ["Settings"],
    "retrieveScopeNote": "Settings metadata can contain organization-level email configuration. Specific settings components depend on org configuration and API version."
  },
  {
    "id": "67",
    "category": "Reports & Analytics",
    "commonName": "Custom Report Types",
    "orgBrowser": "Custom Report Types",
    "cliType": "ReportType",
    "folderPath": "reportTypes/",
    "cliCmd": "sf project retrieve start -m \"ReportType\" -m \"CustomObject\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Custom Report Types define relationships and fields between supported objects.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["ReportType","CustomObject"],
    "retrieveScopeNote": "Retrieves Custom Report Types and Custom Objects within the retrieve scope. Custom Report Types define reportable object relationships and fields."
  },
  {
    "id": "68",
    "category": "Reports & Analytics",
    "commonName": "Analytic Snapshots",
    "orgBrowser": "Analytic Snapshots",
    "cliType": "AnalyticSnapshot",
    "folderPath": "analyticSnapshots/",
    "cliCmd": "sf project retrieve start -m \"AnalyticSnapshot\" -m \"Report\" -m \"Dashboard\"",
    "related": [
      {"type":"Report","folder":"reports/","note":"Analytic Snapshots use source reports.","dependency":"Related / Conditional"},
      {"type":"Dashboard","folder":"dashboards/","note":"Dashboards may be used to visualize snapshot target data.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["AnalyticSnapshot","Report","Dashboard"],
    "retrieveScopeNote": "Retrieves Analytic Snapshots, Reports and Dashboards within the retrieve scope. Source reports and destination object configuration may require additional metadata."
  },
  {
    "id": "69",
    "category": "Reports & Analytics",
    "commonName": "Report Folders",
    "orgBrowser": "Report Folders",
    "cliType": "Folder",
    "folderPath": "reports/",
    "cliCmd": "sf project retrieve start -m \"Report\" -m \"Dashboard\" -m \"Folder\"",
    "related": [
      {"type":"Report","folder":"reports/","note":"Reports are stored in report folders.","dependency":"Related / Conditional"},
      {"type":"Dashboard","folder":"dashboards/","note":"Dashboards are stored in dashboard folders.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Report","Dashboard","Folder"],
    "retrieveScopeNote": "Retrieves Reports, Dashboards and Folder metadata within the retrieve scope. Folder access and sharing may require separate configuration."
  },
    {
    "id": "70",
    "category": "Reports & Analytics",
    "commonName": "Dashboard Folders",
    "orgBrowser": "Dashboard Folders",
    "cliType": "Folder",
    "folderPath": "dashboards/",
    "cliCmd": "sf project retrieve start -m \"Dashboard\" -m \"Folder\"",
    "related": [
      {"type":"Dashboard","folder":"dashboards/","note":"Dashboards are stored in dashboard folders.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Dashboard","Folder"],
    "retrieveScopeNote": "Retrieves Dashboard and Folder metadata within the retrieve scope. Folder sharing and access may require separate configuration."
  },
  {
    "id": "71",
    "category": "Reports & Analytics",
    "commonName": "Documents",
    "orgBrowser": "Documents",
    "cliType": "Document",
    "folderPath": "documents/",
    "cliCmd": "sf project retrieve start -m \"Document\" -m \"Folder\"",
    "related": [
      {"type":"Folder","folder":"documents/","note":"Documents are organized into document folders.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Document","Folder"],
    "retrieveScopeNote": "Retrieves Documents and folder metadata within the retrieve scope. Documents are stored in folders and may have separate access considerations."
  },
  {
    "id": "72",
    "category": "Reports & Analytics",
    "commonName": "Macros",
    "orgBrowser": "Macros",
    "cliType": "Macro",
    "folderPath": "macros/",
    "cliCmd": "sf project retrieve start -m \"Macro\" -m \"Folder\"",
    "related": [
      {"type":"Folder","folder":"macros/","note":"Macros are organized into folders where folder support is enabled.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Macro","Folder"],
    "retrieveScopeNote": "Retrieves Macros and Folder metadata within the retrieve scope. Macro folder support depends on org settings."
  },
  {
    "id": "73",
    "category": "Reports & Analytics",
    "commonName": "Quick Text",
    "orgBrowser": "Quick Text",
    "cliType": "QuickText",
    "folderPath": "quickTexts/",
    "cliCmd": "sf project retrieve start -m \"QuickText\" -m \"Folder\"",
    "related": [
      {"type":"Folder","folder":"quickTexts/","note":"Quick Text records may be organized into folders where folder support is enabled.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["QuickText","Folder"],
    "retrieveScopeNote": "Retrieves Quick Text and Folder metadata within the retrieve scope. Quick Text folder support depends on org settings."
  },
  {
    "id": "74",
    "category": "Integrations",
    "commonName": "Platform Events & Event Subscriptions",
    "orgBrowser": "Platform Events",
    "cliType": "CustomObject",
    "folderPath": "objects/<PlatformEvent>/",
    "cliCmd": "sf project retrieve start -m \"CustomObject\" -m \"ApexTrigger\" -m \"Flow\"",
    "related": [
      {"type":"ApexTrigger","folder":"triggers/","note":"Platform Event subscribers can use Apex Triggers.","dependency":"Related / Conditional"},
      {"type":"Flow","folder":"flows/","note":"Platform Event subscribers may use Platform Event-triggered Flows.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["CustomObject","ApexTrigger","Flow"],
    "retrieveScopeNote": "Platform Events are represented as CustomObject metadata. Retrieves Custom Objects, Apex Triggers and Flows within the retrieve scope. Subscriber implementations are conditional."
  },
  {
    "id": "75",
    "category": "Integrations",
    "commonName": "Custom Notifications",
    "orgBrowser": "Custom Notification Types",
    "cliType": "CustomNotificationType",
    "folderPath": "notificationtypes/",
    "cliCmd": "sf project retrieve start -m \"CustomNotificationType\" -m \"Flow\" -m \"ApexClass\"",
    "related": [
      {"type":"Flow","folder":"flows/","note":"Flows may send notifications using Custom Notification Types.","dependency":"Related / Conditional"},
      {"type":"ApexClass","folder":"classes/","note":"Apex may send notifications using Custom Notification Types.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["CustomNotificationType","Flow","ApexClass"],
    "retrieveScopeNote": "Retrieves Custom Notification Types, Flows and Apex Classes within the retrieve scope. Notification consumers are conditional."
  },
    {
    "id": "76",
    "category": "Integrations",
    "commonName": "Notification Type Configuration",
    "orgBrowser": "Notification Settings",
    "cliType": "NotificationTypeConfig",
    "folderPath": "notificationTypeConfig/",
    "cliCmd": "sf project retrieve start -m \"NotificationTypeConfig\" -m \"CustomNotificationType\"",
    "related": [
      {"type":"CustomNotificationType","folder":"notificationtypes/","note":"Org-level notification delivery settings can refer to standard and custom notification types.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["NotificationTypeConfig","CustomNotificationType"],
    "retrieveScopeNote": "Retrieves Notification Type Configuration and Custom Notification Types within the retrieve scope. Configuration availability depends on supported org settings and API version."
  },
  {
    "id": "77",
    "category": "Code & UI",
    "commonName": "Navigation Menus",
    "orgBrowser": "Navigation Menus",
    "cliType": "NavigationMenu",
    "folderPath": "navigationMenus/",
    "cliCmd": "sf project retrieve start -m \"NavigationMenu\" -m \"Network\"",
    "related": [
      {"type":"Network","folder":"networks/","note":"Navigation Menus may be associated with Experience Cloud site configuration.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["NavigationMenu","Network"],
    "retrieveScopeNote": "Retrieves Navigation Menus and Networks within the retrieve scope. Experience Cloud association is conditional."
  },
  {
    "id": "78",
    "category": "Code & UI",
    "commonName": "Experience Cloud Theme",
    "orgBrowser": "Experience Cloud Themes",
    "cliType": "Network",
    "folderPath": "networks/",
    "cliCmd": "sf project retrieve start -m \"Network\" -m \"ExperienceBundle\" -m \"CustomSite\"",
    "related": [
      {"type":"ExperienceBundle","folder":"experienceBundles/","note":"Experience Cloud sites may use ExperienceBundle metadata.","dependency":"Related / Conditional"},
      {"type":"CustomSite","folder":"sites/","note":"Experience Cloud site configuration may include CustomSite metadata.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Network","ExperienceBundle","CustomSite"],
    "retrieveScopeNote": "Retrieves Network, ExperienceBundle and CustomSite metadata within the retrieve scope. Experience Cloud configuration varies by site type and org."
  },
  {
    "id": "79",
    "category": "Integrations",
    "commonName": "Custom Settings",
    "orgBrowser": "Custom Settings",
    "cliType": "CustomObject",
    "folderPath": "objects/<CustomSetting>/",
    "cliCmd": "sf project retrieve start -m \"CustomObject\" -m \"CustomField\"",
    "related": [
      {"type":"CustomField","folder":"objects/<Object>/fields/","note":"Custom Settings contain field definitions as part of their object metadata.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["CustomObject","CustomField"],
    "retrieveScopeNote": "Custom Settings are represented through CustomObject metadata. Retrieves Custom Objects and Custom Fields within the retrieve scope."
  },
  {
    "id": "80",
    "category": "Integrations",
    "commonName": "Settings Metadata",
    "orgBrowser": "Settings",
    "cliType": "Settings",
    "folderPath": "settings/",
    "cliCmd": "sf project retrieve start -m \"Settings\"",
    "related": [],
    "retrieveTypes": ["Settings"],
    "retrieveScopeNote": "Retrieves supported organization Settings metadata. Settings components vary by org, feature enablement and API version."
  },
    {
    "id": "81",
    "category": "Code & UI",
    "commonName": "Custom Metadata Type",
    "orgBrowser": "Custom Metadata Types",
    "cliType": "CustomObject",
    "folderPath": "objects/<CustomMetadataType>/",
    "cliCmd": "sf project retrieve start -m \"CustomObject\" -m \"CustomMetadata\"",
    "related": [
      {"type":"CustomMetadata","folder":"customMetadata/","note":"Custom Metadata Records belong to Custom Metadata Type definitions.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["CustomObject","CustomMetadata"],
    "retrieveScopeNote": "Retrieves Custom Metadata Type definitions and Custom Metadata Records within the retrieve scope."
  },
  {
    "id": "82",
    "category": "Code & UI",
    "commonName": "Custom Object Actions",
    "orgBrowser": "Object Actions",
    "cliType": "CustomObject",
    "folderPath": "objects/<Object>/",
    "cliCmd": "sf project retrieve start -m \"CustomObject\" -m \"Layout\" -m \"FlexiPage\"",
    "related": [
      {"type":"Layout","folder":"layouts/","note":"Object actions may be configured through supported Layout metadata.","dependency":"Related / Conditional"},
      {"type":"FlexiPage","folder":"flexipages/","note":"Object actions and record experiences may be related to Lightning Record Pages.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["CustomObject","Layout","FlexiPage"],
    "retrieveScopeNote": "Retrieves Custom Objects, Layouts and FlexiPages within the retrieve scope. Action configuration is represented within supported metadata."
  },
  {
    "id": "83",
    "category": "Integrations",
    "commonName": "Data Import / Export Configuration",
    "orgBrowser": "Data Import / Export Settings",
    "cliType": "Settings",
    "folderPath": "settings/",
    "cliCmd": "sf project retrieve start -m \"Settings\" -m \"CustomObject\"",
    "related": [
      {"type":"CustomObject","folder":"objects/","note":"Data management configuration may relate to object metadata.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Settings","CustomObject"],
    "retrieveScopeNote": "Retrieves supported Settings and Custom Objects within the retrieve scope. Data import/export configuration is not fully represented as deployable metadata."
  },
  {
    "id": "84",
    "category": "Security",
    "commonName": "Security Health Check Configuration",
    "orgBrowser": "Security Health Check",
    "cliType": "Settings",
    "folderPath": "settings/",
    "cliCmd": "sf project retrieve start -m \"Settings\"",
    "related": [],
    "retrieveTypes": ["Settings"],
    "retrieveScopeNote": "Security Health Check is primarily an org security assessment. Not every displayed security configuration is represented as a standalone deployable metadata type."
  },
  {
    "id": "85",
    "category": "Security",
    "commonName": "Session Settings",
    "orgBrowser": "Session Settings",
    "cliType": "Settings",
    "folderPath": "settings/",
    "cliCmd": "sf project retrieve start -m \"Settings\"",
    "related": [],
    "retrieveTypes": ["Settings"],
    "retrieveScopeNote": "Session Settings are retrieved through supported Settings metadata. Individual setting availability depends on org configuration and API version."
  },
  {
    "id": "86",
    "category": "Security",
    "commonName": "Password Policies",
    "orgBrowser": "Password Policies",
    "cliType": "Settings",
    "folderPath": "settings/",
    "cliCmd": "sf project retrieve start -m \"Settings\"",
    "related": [],
    "retrieveTypes": ["Settings"],
    "retrieveScopeNote": "Password policy configuration is represented through supported Settings metadata. Availability depends on the org and API version."
  },
    {
    "id": "87",
    "category": "Security",
    "commonName": "Network Access",
    "orgBrowser": "Network Access",
    "cliType": "SecuritySettings",
    "folderPath": "settings/Security.settings",
    "cliCmd": "sf project retrieve start -m \"Settings:Security\"",
    "related": [],
    "retrieveTypes": ["Settings:Security"],
    "retrieveScopeNote": "Network Access configuration is part of Security Settings metadata. Retrieve using the Settings metadata type and the Security component."
  },
  {
    "id": "88",
    "category": "Security",
    "commonName": "Login History & Login Policies",
    "orgBrowser": "Login Policies",
    "cliType": "SecuritySettings",
    "folderPath": "settings/Security.settings",
    "cliCmd": "sf project retrieve start -m \"Settings:Security\"",
    "related": [],
    "retrieveTypes": ["Settings:Security"],
    "retrieveScopeNote": "Supported login policy configuration is represented within Security Settings metadata. Login History records themselves are not retrieved as metadata."
  },
  {
    "id": "89",
    "category": "Security",
    "commonName": "Single Sign-On Settings",
    "orgBrowser": "Single Sign-On Settings",
    "cliType": "AuthConfig / SecuritySettings",
    "folderPath": "settings/ & authProviders/",
    "cliCmd": "sf project retrieve start -m \"Settings:Security\" -m \"AuthProvider\"",
    "related": [
      {"type":"AuthProvider","folder":"authProviders/","note":"Authentication provider configurations may support SSO implementations.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Settings:Security","AuthProvider"],
    "retrieveScopeNote": "Retrieves Security Settings and Auth Providers within the retrieve scope. SSO implementations vary; certificates, connected apps and identity configuration may require separate metadata."
  },
  {
    "id": "90",
    "category": "Security",
    "commonName": "Auth Providers",
    "orgBrowser": "Auth Providers",
    "cliType": "AuthProvider",
    "folderPath": "authProviders/",
    "cliCmd": "sf project retrieve start -m \"AuthProvider\" -m \"ConnectedApp\" -m \"Certificate\"",
    "related": [
      {"type":"ConnectedApp","folder":"connectedApps/","note":"Authentication implementations may involve Connected Apps.","dependency":"Related / Conditional"},
      {"type":"Certificate","folder":"certificates/","note":"Authentication providers may use certificates in supported configurations.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["AuthProvider","ConnectedApp","Certificate"],
    "retrieveScopeNote": "Retrieves Auth Providers, Connected Apps and Certificates within the retrieve scope. Authentication configuration dependencies are conditional."
  },
  {
    "id": "91",
    "category": "Security",
    "commonName": "Identity Providers",
    "orgBrowser": "Identity Providers",
    "cliType": "AuthConfig",
    "folderPath": "settings/",
    "cliCmd": "sf project retrieve start -m \"Settings:Security\" -m \"AuthProvider\" -m \"ConnectedApp\"",
    "related": [
      {"type":"AuthProvider","folder":"authProviders/","note":"Authentication provider configurations may be part of identity integrations.","dependency":"Related / Conditional"},
      {"type":"ConnectedApp","folder":"connectedApps/","note":"Connected Apps may be involved in identity and authentication configuration.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Settings:Security","AuthProvider","ConnectedApp"],
    "retrieveScopeNote": "Identity configuration is distributed across supported metadata types. Identity Provider settings and certificates may require separate configuration and validation."
  },
  {
    "id": "92",
    "category": "Security",
    "commonName": "Login Flows",
    "orgBrowser": "Login Flows",
    "cliType": "LoginFlow",
    "folderPath": "loginFlows/",
    "cliCmd": "sf project retrieve start -m \"LoginFlow\" -m \"ApexClass\" -m \"Flow\"",
    "related": [
      {"type":"ApexClass","folder":"classes/","note":"Login Flows may use Apex implementations.","dependency":"Related / Conditional"},
      {"type":"Flow","folder":"flows/","note":"Login Flow implementations may reference Flow components where supported.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["LoginFlow","ApexClass","Flow"],
    "retrieveScopeNote": "Retrieves Login Flows, Apex Classes and Flows within the retrieve scope. Referenced implementations are conditional."
  },
    {
    "id": "93",
    "category": "Security",
    "commonName": "Two-Factor Authentication Settings",
    "orgBrowser": "Identity Verification Settings",
    "cliType": "Settings",
    "folderPath": "settings/",
    "cliCmd": "sf project retrieve start -m \"Settings:Security\"",
    "related": [],
    "retrieveTypes": ["Settings:Security"],
    "retrieveScopeNote": "Supported identity verification and authentication configuration is represented through Security Settings. Actual MFA enforcement can also depend on permission assignments and org policies."
  },
  {
    "id": "94",
    "category": "Security",
    "commonName": "Security Settings",
    "orgBrowser": "Security Settings",
    "cliType": "Settings",
    "folderPath": "settings/Security.settings",
    "cliCmd": "sf project retrieve start -m \"Settings:Security\"",
    "related": [],
    "retrieveTypes": ["Settings:Security"],
    "retrieveScopeNote": "Retrieves the org Security Settings component, including supported network access, password, login, session and security configuration."
  },
  {
    "id": "95",
    "category": "Security",
    "commonName": "Session Settings",
    "orgBrowser": "Session Settings",
    "cliType": "Settings",
    "folderPath": "settings/Security.settings",
    "cliCmd": "sf project retrieve start -m \"Settings:Security\"",
    "related": [],
    "retrieveTypes": ["Settings:Security"],
    "retrieveScopeNote": "Session Settings are part of the Security Settings component, not a standalone metadata type. Retrieves Security Settings metadata."
  },
  {
    "id": "96",
    "category": "Security",
    "commonName": "Password Policies",
    "orgBrowser": "Password Policies",
    "cliType": "Settings",
    "folderPath": "settings/Security.settings",
    "cliCmd": "sf project retrieve start -m \"Settings:Security\"",
    "related": [],
    "retrieveTypes": ["Settings:Security"],
    "retrieveScopeNote": "Password Policies are part of Security Settings metadata, not a standalone metadata type. Retrieves Security Settings metadata."
  },
  {
    "id": "97",
    "category": "Security",
    "commonName": "Network Access",
    "orgBrowser": "Network Access",
    "cliType": "Settings",
    "folderPath": "settings/Security.settings",
    "cliCmd": "sf project retrieve start -m \"Settings:Security\"",
    "related": [],
    "retrieveTypes": ["Settings:Security"],
    "retrieveScopeNote": "Network Access trusted IP ranges are part of Security Settings metadata. Retrieves Security Settings metadata."
  },
    {
    "id": "98",
    "category": "Security",
    "commonName": "Profile Login IP Restrictions",
    "orgBrowser": "Profiles",
    "cliType": "Profile",
    "folderPath": "profiles/",
    "cliCmd": "sf project retrieve start -m \"Profile\"",
    "related": [],
    "retrieveTypes": ["Profile"],
    "retrieveScopeNote": "Profile login IP restrictions are configured within Profile metadata. Retrieve Profile metadata to retrieve supported profile configuration."
  },
  {
    "id": "99",
    "category": "Security",
    "commonName": "User Authentication Configuration",
    "orgBrowser": "Security Settings",
    "cliType": "Settings",
    "folderPath": "settings/Security.settings",
    "cliCmd": "sf project retrieve start -m \"Settings:Security\"",
    "related": [
      {"type":"AuthProvider","folder":"authProviders/","note":"Authentication provider configuration may be involved.","dependency":"Related / Conditional"},
      {"type":"Certificate","folder":"certificates/","note":"Certificates may be used by supported authentication configurations.","dependency":"Related / Conditional"}
    ],
    "retrieveTypes": ["Settings:Security"],
    "retrieveScopeNote": "Retrieves supported authentication-related Security Settings. Additional authentication metadata may need separate retrieval."
  },
  {
    "id": "100",
    "category": "Security",
    "commonName": "Identity Verification Configuration",
    "orgBrowser": "Identity Verification Settings",
    "cliType": "Settings",
    "folderPath": "settings/Security.settings",
    "cliCmd": "sf project retrieve start -m \"Settings:Security\"",
    "related": [],
    "retrieveTypes": ["Settings:Security"],
    "retrieveScopeNote": "Supported identity verification configuration may be represented within Security Settings. Individual user verification registrations are not retrieved as org metadata."
  },
  

];
/* ==========================================================================
Theme Controls (Site Light/Dark + Code Editor Light/Dark)
========================================================================== */
function toggleSiteTheme() {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("sf-site-theme", next);
  syncThemeLabels();
}
function toggleCodeTheme() {
  const html = document.documentElement;
  const current = html.getAttribute("data-code-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  html.setAttribute("data-code-theme", next);
  localStorage.setItem("sf-code-theme", next);
  syncThemeLabels();
}
function syncThemeLabels() {
  const siteTheme = document.documentElement.getAttribute("data-theme") || "light";
  const codeTheme = document.documentElement.getAttribute("data-code-theme") || "dark";
  const siteBtn = document.getElementById("siteThemeBtn");
  const codeBtn = document.getElementById("codeThemeBtn");
  if (siteBtn) siteBtn.textContent = siteTheme === "dark" ? "☀️ Light UI" : "🌙 Dark UI";
  if (codeBtn) codeBtn.textContent = codeTheme === "dark" ? "📄 Light Code" : "💻 Dark Code";
}
/* ==========================================================================
Toast, Clipboard Copy & Dynamic package.xml Download
========================================================================== */
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }
  function copyCode(btn) {
  const box = btn.closest(".code-box");
  if (!box) return;
  const pre = box.querySelector("pre.code-content");
  if (!pre) return;
  navigator.clipboard.writeText(pre.innerText).then(() => {
  const old = btn.textContent;
  btn.textContent = "✓ Copied";
  btn.classList.add("copied");
  showToast("Copied to clipboard!");
  setTimeout(() => {
  btn.textContent = old;
  btn.classList.remove("copied");
  }, 1800);
  });
}
function downloadXml(itemId) {
  const item = METADATA_ITEMS.find(x => x.id === itemId);
  if (!item) return;

  const grouped = {};
  item.related.forEach(r => {
    if (!grouped[r.type]) grouped[r.type] = [];
    if (!grouped[r.type].includes(r.member)) grouped[r.type].push(r.member);
  });

  let body = "";
  Object.keys(grouped).forEach(type => {
    const members = grouped[type]
      .map(m => "        <members>" + m + "</members>")
      .join("\n");
    body += "    <types>\n" + members + "\n        <name>" + type + "</name>\n    </types>\n";
  });

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<Package xmlns="http://sforce.com">\n' +
    body +
    "    <version>62.0</version>\n" +
    "</Package>\n";

  const blob = new Blob([xml], { type: "application/xml" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = item.id + "-package.xml";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Downloaded " + item.id + "-package.xml");
}

/* ==========================================================================
Interactive SF CLI Builder (on index.html)
========================================================================== */
/* ==========================================================================
   Interactive SF CLI Builder (Zero-Backtick Safe Version)
   ========================================================================== */
function updateCliCommand() {
  const opEl = document.getElementById("cliOp");
  const modeEl = document.getElementById("cliMode");
  const targetEl = document.getElementById("cliTarget");
  const orgEl = document.getElementById("cliOrg");
  const testEl = document.getElementById("cliTestLevel");
  const outEl = document.getElementById("cliOutput");

  if (!opEl || !outEl) return;

  const op = opEl.value;
  const mode = modeEl.value;
  const target = targetEl.value.trim() || "CustomObject:Account";
  const org = orgEl.value.trim() || "my-sandbox";
  const test = testEl ? testEl.value : "Default";

  const verb = op === "deploy" ? "sf project deploy start"
             : op === "validate" ? "sf project deploy validate"
             : "sf project retrieve start";

  const flag = mode === "manifest" ? "--manifest " + target
             : mode === "sourcepath" ? "--source-dir " + target
             : '--metadata "' + target + '"';

  const testFlag = (op !== "retrieve" && test !== "Default") ? " --test-level " + test : "";

  outEl.textContent = verb + " " + flag + testFlag + " --target-org " + org;
}

/* ==========================================================================
   Metadata Coverage Map Renderer (Zero-Backtick Safe Version)
   ========================================================================== */
function toggleDrawer(id, btn) {
  const row = document.getElementById("drawer-" + id);
  if (!row) return;
  const open = row.classList.toggle("open");
  btn.classList.toggle("active", open);
  btn.textContent = open ? "▲ Hide Related" : "▼ Related Bundle (" + btn.dataset.count + ")";
}

// function renderCoverageMap() {
//   const tbody = document.getElementById("coverageBody");
//   if (!tbody) return;

//   const searchInput = document.getElementById("searchBox");
//   const catSelect = document.getElementById("catSelect");
//   const q = (searchInput ? searchInput.value : "").toLowerCase().trim();
//   const cat = catSelect ? catSelect.value : "ALL";

//   const filtered = METADATA_ITEMS.filter(item => {
//     const catMatch = cat === "ALL" || item.category === cat;
//     const textBlob = [
//       item.commonName,
//       item.orgBrowser,
//       item.cliType,
//       item.folderPath,
//       item.category,
//       item.related.map(r => r.type + " " + r.folder + " " + r.note).join(" ")
//     ].join(" ").toLowerCase();
//     return catMatch && textBlob.includes(q);
//   });

//   if (filtered.length === 0) {
//     tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:24px; color:var(--text-muted);">No matching components found. Try clearing your filter.</td></tr>';
//     return;
//   }

//   tbody.innerHTML = filtered.map(item => {
//     const relatedCards = item.related.map(r =>
//       '<div class="dep-card">' +
//         '<code class="inline">' + r.type + '</code>' +
//         '<span class="dep-path">📁 ' + r.folder + '</span>' +
//         '<div style="color:var(--text-body);">' + r.note + '</div>' +
//       '</div>'
//     ).join("");

//     return (
//       '<tr class="main-row">' +
//         '<td data-label="Common Name">' +
//           '<strong>' + item.commonName + '</strong><br />' +
//           '<span style="font-size:0.78rem; color:var(--text-muted);">' + item.category + '</span>' +
//         '</td>' +
//         '<td data-label="VS Code Org Browser Name">' + item.orgBrowser + '</td>' +
//         '<td data-label="SF CLI Metadata Type (-m)"><code class="inline">' + item.cliType + '</code></td>' +
//         '<td data-label="force-app/main/default/ Path"><code class="inline">force-app/main/default/' + escapeHtml(item.folderPath) + '</code></td>' +
//         '<td data-label="Related Components">' +
//           '<button type="button" class="btn-outline" data-count="' + item.related.length + '" onclick="toggleDrawer(\'' + item.id + '\', this)">' +
//             '▼ Related Bundle (' + item.related.length + ')' +
//           '</button>' +
//         '</td>' +
//       '</tr>' +
//       '<tr class="drawer-row" id="drawer-' + item.id + '">' +
//         '<td colspan="5">' +
//           '<div class="drawer-inner">' +
//             '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">' +
//               '<strong>Grouped Dependencies to Retrieve &amp; Deploy Together (' + item.commonName + '):</strong>' +
//               '<button type="button" class="btn" onclick="downloadXml(\'' + item.id + '\')">⬇ Download package.xml</button>' +
//             '</div>' +
//             '<div class="dep-grid">' + relatedCards + '</div>' +
//             '<div class="code-box" style="margin:0;">' +
//               '<div class="code-bar">' +
//                 '<span class="code-title">Multi-Component Retrieve CLI Command</span>' +
//                 '<button type="button" class="copy-btn" onclick="copyCode(this)">Copy</button>' +
//               '</div>' +
//               '<pre class="code-content">' + item.cliCmd + '</pre>' +
//             '</div>' +
//           '</div>' +
//         '</td>' +
//       '</tr>'
//     );
//   }).join("");
// }

/* ==========================================================================
   Boot on DOM Ready
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const siteTheme = localStorage.getItem("sf-site-theme") || "light";
  const codeTheme = localStorage.getItem("sf-code-theme") || "dark";

  document.documentElement.setAttribute("data-theme", siteTheme);
  document.documentElement.setAttribute("data-code-theme", codeTheme);
  syncThemeLabels();

  updateCliCommand();
  renderCoverageMap();
});

/* ==========================================================================
Metadata Coverage Map Renderer (on metadata-map.html)
========================================================================== */

function renderCoverageMap() {
  const tbody = document.getElementById("coverageBody");
  if (!tbody) return;

  const searchInput = document.getElementById("searchBox");
  const catSelect = document.getElementById("catSelect");
  const q = (searchInput ? searchInput.value : "").toLowerCase().trim();
  const cat = catSelect ? catSelect.value : "ALL";

  const filtered = METADATA_ITEMS.filter(item => {
    const catMatch = cat === "ALL" || item.category === cat;
    const textBlob = [
      item.commonName,
      item.orgBrowser,
      item.cliType,
      item.folderPath,
      item.category,
      item.related.map(r => r.type + " " + r.folder + " " + r.note).join(" ")
    ].join(" ").toLowerCase();
    return catMatch && textBlob.includes(q);
  });

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:24px; color:var(--text-muted);">No matching components found. Try clearing your filter.</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map(item => {
    const relatedCards = item.related.map(r =>
      '<div class="dep-card">' +
        '<code class="inline">' + r.type + '</code>' +
        '<span class="dep-path">📁 ' + r.folder + '</span>' +
        '<div style="color:var(--text-body);">' + r.note + '</div>' +
      '</div>'
    ).join("");

    return (
      '<tr class="main-row">' +
        '<td data-label="Common Name">' +
          '<strong>' + item.commonName + '</strong><br />' +
          '<span style="font-size:0.78rem; color:var(--text-muted);">' + item.category + '</span>' +
        '</td>' +
        '<td data-label="VS Code Org Browser Name">' + item.orgBrowser + '</td>' +
        '<td data-label="SF CLI Metadata Type (-m)"><code class="inline">' + item.cliType + '</code></td>' +
        '<td data-label="force-app/main/default/ Path"><code class="inline">' + item.folderPath + '</code></td>' +
        '<td data-label="Related Components">' +
          '<button type="button" class="btn-outline" data-count="' + item.related.length + '" onclick="toggleDrawer(\'' + item.id + '\', this)">' +
            '▼ Related Bundle (' + item.related.length + ')' +
          '</button>' +
        '</td>' +
      '</tr>' +
      '<tr class="drawer-row" id="drawer-' + item.id + '">' +
        '<td colspan="5">' +
          '<div class="drawer-inner">' +
            '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">' +
              '<strong>Grouped Dependencies to Retrieve &amp; Deploy Together (' + item.commonName + '):</strong>' +
              '<button type="button" class="btn" onclick="downloadXml(\'' + item.id + '\')">⬇ Download package.xml</button>' +
            '</div>' +
            '<div class="dep-grid">' + relatedCards + '</div>' +
            '<div class="code-box" style="margin:0;">' +
              '<div class="code-bar">' +
                '<span class="code-title">Multi-Component Retrieve CLI Command</span>' +
                '<button type="button" class="copy-btn" onclick="copyCode(this)">Copy</button>' +
              '</div>' +
              '<pre class="code-content">' + item.cliCmd + '</pre>' +
            '</div>' +
          '</div>' +
        '</td>' +
      '</tr>'
    );
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  const siteTheme = localStorage.getItem("sf-site-theme") || "light";
  const codeTheme = localStorage.getItem("sf-code-theme") || "dark";

  document.documentElement.setAttribute("data-theme", siteTheme);
  document.documentElement.setAttribute("data-code-theme", codeTheme);
  syncThemeLabels();

  updateCliCommand();
  renderCoverageMap();
});

/* ==========================================================================
Boot on DOM Ready
========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const siteTheme = localStorage.getItem("sf-site-theme") || "light";
  const codeTheme = localStorage.getItem("sf-code-theme") || "dark";
  document.documentElement.setAttribute("data-theme", siteTheme);
  document.documentElement.setAttribute("data-code-theme", codeTheme);
  syncThemeLabels();
  updateCliCommand();
  renderCoverageMap();
});

function toggleMobileNav() {
  const menu = document.getElementById("navMenu");
  const backdrop = document.getElementById("navBackdrop");
  if (menu) menu.classList.toggle("open");
  if (backdrop) backdrop.classList.toggle("open");
}


function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}


function renderBundleCheckboxes() {
  const container = document.getElementById("bundleCheckboxes");
  if (!container) return;

  container.innerHTML = METADATA_ITEMS.map(item =>
    '<label class="dep-card" style="display:flex; align-items:flex-start; gap:8px; cursor:pointer;">' +
      '<input type="checkbox" class="bundle-chk" value="' + item.id + '" style="margin-top:4px;" />' +
      '<span><strong>' + item.commonName + '</strong><br /><small style="color:var(--text-muted);">' + item.related.length + ' components</small></span>' +
    '</label>'
  ).join("");
}

function clearBundleSelections() {
  document.querySelectorAll(".bundle-chk").forEach(cb => { cb.checked = false; });
}

function downloadCombinedXml() {
  const selectedIds = Array.from(document.querySelectorAll(".bundle-chk:checked")).map(cb => cb.value);
  if (selectedIds.length === 0) {
    showToast("Select at least one bundle first!");
    return;
  }

  const grouped = {};
  selectedIds.forEach(id => {
    const item = METADATA_ITEMS.find(x => x.id === id);
    if (!item) return;
    item.related.forEach(r => {
      if (!grouped[r.type]) grouped[r.type] = [];
      if (!grouped[r.type].includes(r.member)) grouped[r.type].push(r.member);
    });
  });

  let body = "";
  Object.keys(grouped).forEach(type => {
    const members = grouped[type].map(m => "        <members>" + m + "</members>").join("\n");
    body += "    <types>\n" + members + "\n        <name>" + type + "</name>\n    </types>\n";
  });

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<Package xmlns="http://sforce.com">\n' +
    body +
    "    <version>62.0</version>\n" +
    "</Package>\n";

  const blob = new Blob([xml], { type: "application/xml" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "combined-package.xml";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Downloaded combined-package.xml (" + selectedIds.length + " bundles)");
}

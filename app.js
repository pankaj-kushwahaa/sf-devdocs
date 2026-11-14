/* SF Dev School — themes, copy, CLI builder, and the metadata catalog. */
(function () {
  "use strict";

  var SITE_KEY = "sf-site-theme";
  var CODE_KEY = "sf-code-theme";

  function storageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (err) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (err) {
      /* file:// or private mode can block storage; the toggle still works */
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function escapeXml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function scan(src, patterns) {
    var i = 0;
    var out = "";
    while (i < src.length) {
      var matched = false;
      for (var p = 0; p < patterns.length; p += 1) {
        var m = patterns[p].re.exec(src.slice(i));
        if (m && m.index === 0) {
          out += '<span class="' + patterns[p].cls + '">' + escapeHtml(m[0]) + "</span>";
          i += m[0].length;
          matched = true;
          break;
        }
      }
      if (!matched) {
        out += escapeHtml(src.charAt(i));
        i += 1;
      }
    }
    return out;
  }

  var BASH_PATTERNS = [
    { cls: "tok-c", re: /^#[^\n]*/ },
    { cls: "tok-str", re: /^"(?:\\.|[^"\\])*"/ },
    { cls: "tok-str", re: /^'(?:\\.|[^'\\])*'/ },
    { cls: "tok-flag", re: /^--[a-zA-Z][\w-]*/ },
    { cls: "tok-flag", re: /^-[a-zA-Z]\b/ },
    {
      cls: "tok-kw",
      re: /^(?:sf|project|retrieve|deploy|start|validate|quick|org|login|web|list|open|data|query|apex|run|generate|config|set|get|create|scratch|version|preview|report|resume|cancel)\b/
    },
    { cls: "tok-num", re: /^\d+(?:\.\d+)?/ }
  ];

  var APEX_PATTERNS = [
    { cls: "tok-c", re: /^\/\/[^\n]*/ },
    { cls: "tok-c", re: /^\/\*[\s\S]*?\*\// },
    { cls: "tok-str", re: /^'(?:\\.|[^'\\])*'/ },
    {
      cls: "tok-kw",
      re: /^(?:public|private|protected|global|class|interface|trigger|static|void|if|else|return|new|null|true|false|this|super|for|while|try|catch|finally|throw|override|virtual|abstract|extends|implements|with|sharing|without|inherited|insert|update|upsert|delete|merge|System|Test|List|Map|Set|String|Integer|Boolean|Id|on|before|after)\b/
    },
    { cls: "tok-num", re: /^\d+(?:\.\d+)?/ }
  ];

  function highlightXmlTag(tag) {
    var m = tag.match(/^(<\/?)([\w:.-]+)/);
    if (!m) return escapeHtml(tag);
    var html = escapeHtml(m[1]) + '<span class="tok-tag">' + escapeHtml(m[2]) + "</span>";
    var rest = escapeHtml(tag.slice(m[0].length));
    rest = rest.replace(
      /([\w:.-]+)(=)(&quot;[^&]*&quot;|"[^"]*"|'[^']*')/g,
      '<span class="tok-attr">$1</span>$2<span class="tok-str">$3</span>'
    );
    return html + rest;
  }

  function highlightXml(src) {
    var i = 0;
    var out = "";
    while (i < src.length) {
      if (src.startsWith("<!--", i)) {
        var end = src.indexOf("-->", i + 4);
        var j = end === -1 ? src.length : end + 3;
        out += '<span class="tok-c">' + escapeHtml(src.slice(i, j)) + "</span>";
        i = j;
        continue;
      }
      if (src.charAt(i) === "<") {
        var gt = src.indexOf(">", i + 1);
        var stop = gt === -1 ? src.length : gt + 1;
        out += highlightXmlTag(src.slice(i, stop));
        i = stop;
        continue;
      }
      var next = src.indexOf("<", i);
      var textEnd = next === -1 ? src.length : next;
      out += escapeHtml(src.slice(i, textEnd));
      i = textEnd;
    }
    return out;
  }

  function highlight(src, lang) {
    if (lang === "xml") return highlightXml(src);
    if (lang === "apex") return scan(src, APEX_PATTERNS);
    if (lang === "bash" || lang === "cli") return scan(src, BASH_PATTERNS);
    return escapeHtml(src);
  }

  function normalizedCodeText(codeEl) {
    if (codeEl.dataset.raw != null && codeEl.dataset.raw !== "") return codeEl.dataset.raw;
    var text = codeEl.textContent || "";
    if (text.charAt(0) === "\n") text = text.slice(1);
    if (text.charAt(text.length - 1) === "\n") text = text.slice(0, -1);
    return text;
  }

  function paintCodeElement(codeEl) {
    if (!codeEl || codeEl.dataset.painted === "1") return;
    var lang = codeEl.getAttribute("data-lang") || "";
    var raw = normalizedCodeText(codeEl);
    codeEl.dataset.raw = raw;
    codeEl.innerHTML = highlight(raw, lang);
    codeEl.dataset.painted = "1";
  }

  function setCodeText(codeEl, text, lang) {
    codeEl.setAttribute("data-lang", lang);
    codeEl.dataset.raw = text;
    codeEl.dataset.painted = "1";
    codeEl.innerHTML = highlight(text, lang);
  }

  function paintAllCode(root) {
    var nodes = (root || document).querySelectorAll("pre.code code");
    for (var i = 0; i < nodes.length; i += 1) paintCodeElement(nodes[i]);
  }

  var toastTimer = 0;
  function toast(message) {
    var el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.classList.remove("show");
    }, 1800);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      try {
        var ok = document.execCommand("copy");
        document.body.removeChild(area);
        if (ok) resolve();
        else reject(new Error("copy failed"));
      } catch (err) {
        document.body.removeChild(area);
        reject(err);
      }
    });
  }

  function quoteArg(value) {
    if (/[\s"]/.test(value)) return '"' + value.replace(/"/g, '\\"') + '"';
    return value;
  }

  function applySiteTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    storageSet(SITE_KEY, theme);
    var btn = document.getElementById("site-theme-btn");
    if (btn) {
      var dark = theme === "dark";
      btn.textContent = dark ? "Dark Mode" : "Light Mode";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "Site theme is dark. Switch to light mode." : "Site theme is light. Switch to dark mode.");
    }
  }

  function applyCodeTheme(theme) {
    document.documentElement.setAttribute("data-code", theme);
    storageSet(CODE_KEY, theme);
    var btn = document.getElementById("code-theme-btn");
    if (btn) {
      var dark = theme === "dark";
      btn.textContent = dark ? "Dark Code" : "Light Code";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "Code editor theme is dark. Switch to light code." : "Code editor theme is light. Switch to dark code.");
    }
  }

  function initThemes() {
    var site = document.documentElement.getAttribute("data-theme") || storageGet(SITE_KEY) || "light";
    var code = document.documentElement.getAttribute("data-code") || storageGet(CODE_KEY) || "dark";
    if (site !== "dark" && site !== "light") site = "light";
    if (code !== "dark" && code !== "light") code = "dark";
    applySiteTheme(site);
    applyCodeTheme(code);
    var siteBtn = document.getElementById("site-theme-btn");
    var codeBtn = document.getElementById("code-theme-btn");
    if (siteBtn) {
      siteBtn.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applySiteTheme(next);
      });
    }
    if (codeBtn) {
      codeBtn.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-code") === "dark" ? "light" : "dark";
        applyCodeTheme(next);
      });
    }
  }

  function initNav() {
    var button = document.getElementById("hamburger");
    var nav = document.getElementById("site-nav");
    if (button && nav) {
      button.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        button.setAttribute("aria-expanded", open ? "true" : "false");
        button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      });
      nav.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
          nav.classList.remove("open");
          button.setAttribute("aria-expanded", "false");
          button.setAttribute("aria-label", "Open menu");
        }
      });
    }
    var tocButton = document.getElementById("toc-toggle");
    var toc = document.getElementById("toc");
    if (tocButton && toc) {
      tocButton.addEventListener("click", function () {
        var open = toc.classList.toggle("open");
        tocButton.setAttribute("aria-expanded", open ? "true" : "false");
        tocButton.textContent = open ? "Hide contents" : "Contents";
      });
    }
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (nav) nav.classList.remove("open");
        if (button) {
          button.setAttribute("aria-expanded", "false");
          button.setAttribute("aria-label", "Open menu");
        }
      }
    });
  }

  function initTocSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));
    if (!links.length || !("IntersectionObserver" in window)) return;
    var byId = {};
    links.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var section = document.getElementById(id);
      if (section && !byId[id]) byId[id] = link;
    });
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (link) { link.classList.remove("active"); });
          var active = byId[entry.target.id];
          if (active) active.classList.add("active");
        });
      },
      { rootMargin: "-15% 0px -75% 0px", threshold: 0.01 }
    );
    Object.keys(byId).forEach(function (id) {
      observer.observe(document.getElementById(id));
    });
  }

  function initCopy() {
    document.addEventListener("click", function (event) {
      var button = event.target.closest(".copy-btn");
      if (!button) return;
      var snippet = button.closest(".snippet");
      var code = snippet ? snippet.querySelector("code") : null;
      if (!code) return;
      var text = code.dataset.raw != null ? code.dataset.raw : normalizedCodeText(code);
      copyText(text).then(function () {
        toast("Copied to clipboard!");
        var previous = button.textContent;
        button.textContent = "Copied";
        button.classList.add("copied");
        window.setTimeout(function () {
          button.textContent = previous;
          button.classList.remove("copied");
        }, 1200);
      }).catch(function () {
        toast("Copy failed. Select the code and copy it manually.");
      });
    });
  }

  function snippetHtml(label, lang, text) {
    return (
      '<div class="snippet">' +
      '<div class="snippet-bar"><span class="snippet-label">' + escapeHtml(label) + '</span>' +
      '<button type="button" class="copy-btn">Copy</button></div>' +
      '<pre class="code"><code data-lang="' + escapeHtml(lang) + '"></code></pre></div>'
    );
  }

  /* ------------------------------------------------------------------ */
  /* Metadata catalog                                                    */
  /* Example member names are templates. Replace them with org API names. */
  /* ------------------------------------------------------------------ */

  var CATALOG = [
    {
      id: "named-credential",
      commonName: "Named Credential",
      orgBrowser: "Named Credentials",
      metadataType: "NamedCredential",
      folder: "force-app/main/default/namedCredentials/",
      file: "My_API.namedCredential-meta.xml",
      pathNote: "Modern named credentials store the callout endpoint and point at an External Credential. The password or client secret is not in this file.",
      category: "Integration",
      member: "My_API",
      summary: "A Named Credential is the endpoint Apex calls (callout:My_API). Retrieving only this file does not bring the authentication setup, the permission that lets a user use it, or the browser allow-list.",
      related: [
        { common: "External Credential", type: "ExternalCredential", member: "My_API_Auth", need: "required", why: "Current named credentials do not store the protocol. The External Credential holds OAuth, JWT, custom, or another protocol, plus the named principals. Legacy password named credentials keep the username on the Named Credential itself and have no External Credential; the password still never comes down in XML." },
        { common: "Permission Set (principal access)", type: "PermissionSet", member: "My_API_Access", need: "required", why: "A user can invoke the callout only when a permission set or profile grants External Credential Principal Access. In the permission set XML that looks like My_API_Auth-Admin (external credential name, a hyphen, principal name). The callout deploys and still fails at runtime without this grant." },
        { common: "Remote Site Setting", type: "RemoteSiteSetting", member: "My_API_Host", need: "when needed", why: "Callouts that go through the Named Credential URL are allowed by that credential. Add a Remote Site Setting when Apex calls the host directly, or when the token endpoint is a different host that the credential does not cover. A missing remote site throws an unauthorized endpoint exception." },
        { common: "CSP Trusted Site", type: "CspTrustedSite", member: "My_API_Browser", need: "when needed", why: "Server-side Apex does not consult Content Security Policy. Lightning, LWC, and Visualforce that load the same host in the browser do. Add a CSP Trusted Site (connect-src, plus img-src or frame-src if you display or embed it) or the browser blocks the request after the Apex callout already works." }
      ]
    },
    {
      id: "external-credential",
      commonName: "External Credential",
      orgBrowser: "External Credentials",
      metadataType: "ExternalCredential",
      folder: "force-app/main/default/externalCredentials/",
      file: "My_API_Auth.externalCredential-meta.xml",
      pathNote: "Principals are inside this file. Secrets typed in Setup are not retrieved.",
      category: "Integration",
      member: "My_API_Auth",
      summary: "The authentication definition that a modern Named Credential points at. Deploying it alone does not create the callout endpoint and does not grant anyone the right to use a principal.",
      related: [
        { common: "Named Credential", type: "NamedCredential", member: "My_API", need: "required", why: "Apex callout: endpoints are Named Credentials. The External Credential is only the auth protocol. Retrieve both or the target org has principals with nothing pointing at a URL." },
        { common: "Permission Set (principal access)", type: "PermissionSet", member: "My_API_Access", need: "required", why: "Principal access is not implied by the credential. Put externalCredentialPrincipalAccesses on a permission set and assign that set to the integration user." },
        { common: "Remote Site Setting", type: "RemoteSiteSetting", member: "My_API_Token_Host", need: "when needed", why: "OAuth token hosts that differ from the named credential endpoint still need a Remote Site Setting when Salesforce must call that host outside the credential allow-list." }
      ]
    },
    {
      id: "custom-object",
      commonName: "Custom Object",
      orgBrowser: "Custom Objects",
      metadataType: "CustomObject",
      folder: "force-app/main/default/objects/Invoice__c/",
      file: "Invoice__c.object-meta.xml",
      pathNote: "Source format also writes fields/, validationRules/, listViews/, recordTypes/, compactLayouts/, fieldSets/, and webLinks/ under this folder. Layouts, triggers, tabs, and permissions are not in the folder.",
      category: "Data Model",
      member: "Invoice__c",
      summary: "Retrieving a custom object downloads the object and the child metadata stored inside it. It does not download page layouts, Lightning record pages, Apex triggers, tabs, apps, flows, sharing rules, or field-level security.",
      related: [
        { common: "Custom Field", type: "CustomField", member: "Invoice__c.Status__c", need: "required", why: "In source format, fields already arrive inside the object retrieve. Name the field in the manifest when you want that field called out, and whenever you deploy a field to an org where users still need field-level security. A field with no FLS is invisible." },
        { common: "Validation Rule", type: "ValidationRule", member: "Invoice__c.Amount_Positive", need: "required", why: "Validation rules live under the object and come along with a CustomObject retrieve. They are still a separate member if you package one rule. They are not the same thing as workflow rules, assignment rules, or sharing rules, which are other metadata types." },
        { common: "Page Layout", type: "Layout", member: "Invoice__c-Invoice Layout", need: "required", why: "Layouts are not children of CustomObject. The member name is Object-Layout Name. Without the layout, Classic and any Lightning page that still uses the layout will not show the new fields." },
        { common: "Lightning Record Page", type: "FlexiPage", member: "Invoice_Record_Page", need: "required", why: "The Lightning page users actually open is a FlexiPage. Org Browser labels it Lightning Pages. The object retrieve never includes it, and a new field is easy to miss on the page even after the layout is deployed." },
        { common: "Custom Tab", type: "CustomTab", member: "Invoice__c", need: "when needed", why: "A tab is its own metadata type. The object can exist and still have no tab, so it will not show up in the App Launcher." },
        { common: "Apex Trigger", type: "ApexTrigger", member: "InvoiceTrigger", need: "when needed", why: "Triggers sit on the object in Setup, but they are ApexTrigger metadata under triggers/. The trigger file is not enough on its own." },
        { common: "Trigger Handler", type: "ApexClass", member: "InvoiceTriggerHandler", need: "when needed", why: "Handler logic is a separate Apex class. Deploy it in the same command as the trigger or the trigger does not compile." },
        { common: "Trigger Test", type: "ApexClass", member: "InvoiceTriggerHandlerTest", need: "when needed", why: "Production requires coverage above 0% on every trigger. The test class is another ApexClass member, not part of the trigger file." },
        { common: "Permission Set (object and FLS)", type: "PermissionSet", member: "Invoice_Access", need: "required", why: "Object permissions and field-level security live on PermissionSet or Profile, not on the object. Deploy the permission set or users cannot see or edit the object. Prefer a permission set over a profile when you move metadata between orgs." }
      ]
    },
    {
      id: "custom-field",
      commonName: "Custom Field",
      orgBrowser: "Custom Fields (nested under the object)",
      metadataType: "CustomField",
      folder: "force-app/main/default/objects/Invoice__c/fields/",
      file: "Status__c.field-meta.xml",
      pathNote: "Member format is Object.Field. Standard object example: Account.CustomerPriority__c.",
      category: "Data Model",
      member: "Invoice__c.Status__c",
      summary: "A single field retrieve writes one field file. It does not update the layout, the Lightning page, field-level security, or a global picklist the field references.",
      related: [
        { common: "Permission Set (FLS)", type: "PermissionSet", member: "Invoice_Access", need: "required", why: "New fields deploy as hidden. Field permissions on the permission set are what make the field readable or editable. Retrieving the permission set together with the field keeps those fieldPermissions in the XML." },
        { common: "Page Layout", type: "Layout", member: "Invoice__c-Invoice Layout", need: "required", why: "Adding a field file does not place the field on a layout. Include every layout that should show it. Quote the member on the command line because layout names contain a space." },
        { common: "Global Value Set", type: "GlobalValueSet", member: "Invoice_Status", need: "when needed", why: "A picklist restricted to a global value set does not contain the values itself. Deploy the GlobalValueSet or the field deploy fails with a missing value set, or the values differ between orgs." }
      ]
    },
    {
      id: "validation-rule",
      commonName: "Validation Rule",
      orgBrowser: "Validation Rules (nested under the object)",
      metadataType: "ValidationRule",
      folder: "force-app/main/default/objects/Invoice__c/validationRules/",
      file: "Amount_Positive.validationRule-meta.xml",
      pathNote: "Member format is Object.RuleName. A full CustomObject retrieve already includes these files.",
      category: "Data Model",
      member: "Invoice__c.Amount_Positive",
      summary: "Validation rules travel with the object in source format. Retrieve one rule when you do not want the rest of the object. The formula can reference fields that must already exist in the target org.",
      related: [
        { common: "Custom Field", type: "CustomField", member: "Invoice__c.Amount__c", need: "required", why: "The error formula is not self-contained if it references a field that the target org does not have. Deploy the field first or in the same command." },
        { common: "Custom Object", type: "CustomObject", member: "Invoice__c", need: "when needed", why: "A brand-new object and its first validation rule should move together. On an object that already exists in the target, the rule file is enough." }
      ]
    },
    {
      id: "layout",
      commonName: "Page Layout",
      orgBrowser: "Layouts",
      metadataType: "Layout",
      folder: "force-app/main/default/layouts/",
      file: "Invoice__c-Invoice Layout.layout-meta.xml",
      pathNote: "The file name is Object-Layout Name.layout-meta.xml and keeps the space.",
      category: "User Interface",
      member: "Invoice__c-Invoice Layout",
      summary: "Layouts are separate from the object. Assignments of which profile or record type sees the layout are stored on the profile or record type, not only on the layout file.",
      related: [
        { common: "Custom Object", type: "CustomObject", member: "Invoice__c", need: "required", why: "The layout's object and the fields it places must exist. A layout deploy fails when it references a field the target org does not have." },
        { common: "Lightning Record Page", type: "FlexiPage", member: "Invoice_Record_Page", need: "when needed", why: "If the Lightning page uses Dynamic Forms, the layout is no longer what users see. Retrieve the FlexiPage or the UI change you made in App Builder never comes down." },
        { common: "Permission Set or Profile", type: "PermissionSet", member: "Invoice_Access", need: "when needed", why: "Layout assignment for classic profile assignments lives on the Profile. Record-type layout mappings live on the record type. A permission set does not assign a layout, but it still supplies the FLS the layout fields need." }
      ]
    },
    {
      id: "flexipage",
      commonName: "Lightning Page",
      orgBrowser: "Lightning Pages",
      metadataType: "FlexiPage",
      folder: "force-app/main/default/flexipages/",
      file: "Invoice_Record_Page.flexipage-meta.xml",
      pathNote: "Record pages, app pages, and home pages are all FlexiPage. Activation (org default, app default, app-and-record-type) is part of the flexipage XML.",
      category: "User Interface",
      member: "Invoice_Record_Page",
      summary: "Org Browser says Lightning Pages. The CLI type is FlexiPage. A record page does not include the LWC bundles or fields it drops onto the canvas.",
      related: [
        { common: "Lightning Web Component", type: "LightningComponentBundle", member: "invoicePanel", need: "when needed", why: "Every custom component on the page is a separate bundle under lwc/. The page XML only stores the component name." },
        { common: "Custom Object", type: "CustomObject", member: "Invoice__c", need: "when needed", why: "A record page is bound to an object. Deploy the object and the fields the page references, or activation fails." },
        { common: "Custom Application", type: "CustomApplication", member: "Invoice_App", need: "when needed", why: "App-default and app-plus-record-type activation points at a CustomApplication. Retrieve the app when the page should open inside that app." }
      ]
    },
    {
      id: "custom-tab",
      commonName: "Custom Tab",
      orgBrowser: "Custom Tabs",
      metadataType: "CustomTab",
      folder: "force-app/main/default/tabs/",
      file: "Invoice__c.tab-meta.xml",
      pathNote: "Object tabs use the object API name. Lightning component tabs and web tabs use the tab's own developer name.",
      category: "User Interface",
      member: "Invoice__c",
      summary: "A tab is not created when you create the object. Tab visibility for users is a permission, not a property of the tab file.",
      related: [
        { common: "Custom Object", type: "CustomObject", member: "Invoice__c", need: "required", why: "An object tab has nothing to open if the object is missing." },
        { common: "Custom Application", type: "CustomApplication", member: "Invoice_App", need: "required", why: "Tabs appear in an app only when that app's CustomApplication lists them. Retrieve the app or the tab exists in Setup and not in the navigation users use." },
        { common: "Permission Set (tab visibility)", type: "PermissionSet", member: "Invoice_Access", need: "required", why: "tabSettings on the permission set (DefaultOn, DefaultOff, or Hidden) decide whether the user gets the tab. The tab file alone leaves it hidden." }
      ]
    },
    {
      id: "custom-app",
      commonName: "Lightning App",
      orgBrowser: "Custom Applications",
      metadataType: "CustomApplication",
      folder: "force-app/main/default/applications/",
      file: "Invoice_App.app-meta.xml",
      pathNote: "Classic apps and Lightning apps are both CustomApplication. The file lists the tabs and the default utility bar.",
      category: "User Interface",
      member: "Invoice_App",
      summary: "The app is the navigation shell. It does not contain the objects, tabs, pages, or permission that lets a user see the app.",
      related: [
        { common: "Custom Tab", type: "CustomTab", member: "Invoice__c", need: "required", why: "The app XML references tabs by name. Deploy the tabs in the same retrieve or the app deploy fails on the missing tab." },
        { common: "Lightning Page", type: "FlexiPage", member: "Invoice_Utility_Bar", need: "when needed", why: "Utility bars and app pages are FlexiPages. They are not embedded in the app file." },
        { common: "Permission Set (app visibility)", type: "PermissionSet", member: "Invoice_Access", need: "required", why: "applicationVisibilities on a permission set is what shows the app in the App Launcher. Without it, only users who already have the app through a profile will see it." }
      ]
    },
    {
      id: "lwc",
      commonName: "Lightning Web Component",
      orgBrowser: "Lightning Web Components",
      metadataType: "LightningComponentBundle",
      folder: "force-app/main/default/lwc/invoicePanel/",
      file: "invoicePanel.js, invoicePanel.html, invoicePanel.js-meta.xml",
      pathNote: "The member name is the folder name (camel case). The meta XML sets apiVersion, targets, and whether the component is exposed.",
      category: "User Interface",
      member: "invoicePanel",
      summary: "An LWC bundle is the component folder only. The Apex it imports, the labels it displays, the static resource it loads, and the permission to run the Apex are separate types.",
      related: [
        { common: "Apex Controller", type: "ApexClass", member: "InvoicePanelController", need: "required", why: "Methods the component imports with @salesforce/apex live in an ApexClass. The bundle retrieve does not download that class. Deploy the class or the component loads and every wire or imperative call fails." },
        { common: "Apex Test", type: "ApexClass", member: "InvoicePanelControllerTest", need: "required", why: "Production deploys that include the controller need test coverage. Ship the test class in the same payload so RunSpecifiedTests or RunLocalTests can cover the new Apex." },
        { common: "Permission Set (Apex access)", type: "PermissionSet", member: "Invoice_Panel_Access", need: "required", why: "classAccesses on a permission set grants the Apex class. LWC users who are not admins get an insufficient-privileges error on the controller when this is missing. The component's isExposed flag is not that grant." },
        { common: "Custom Label", type: "CustomLabel", member: "InvoicePanel_Title", need: "when needed", why: "Imports of @salesforce/label resolve to CustomLabel records stored in the single labels file. A missing label deploys as a blank or fails the component reference." },
        { common: "Static Resource", type: "StaticResource", member: "InvoicePanelAssets", need: "when needed", why: "Third-party scripts, styles, and images loaded with @salesforce/resourceUrl are StaticResource files, not part of the bundle. Platform ResourceLoader will 404 if the resource was not deployed." }
      ]
    },
    {
      id: "aura",
      commonName: "Aura Component",
      orgBrowser: "Aura Components",
      metadataType: "AuraDefinitionBundle",
      folder: "force-app/main/default/aura/invoiceButton/",
      file: "invoiceButton.cmp, invoiceButton.cmp-meta.xml, invoiceButtonController.js",
      pathNote: "Helper, renderer, CSS, design, and SVG files sit in the same folder when the component uses them.",
      category: "User Interface",
      member: "invoiceButton",
      summary: "Aura bundles are a different metadata type from LWC. A flexipage can reference either. Retrieve the bundle you actually placed on the page.",
      related: [
        { common: "Apex Controller", type: "ApexClass", member: "InvoiceButtonController", need: "when needed", why: "The controller attribute on the .cmp points at an Apex class. That class is ApexClass metadata." },
        { common: "Apex Test", type: "ApexClass", member: "InvoiceButtonControllerTest", need: "when needed", why: "Cover the controller before a production deploy. Aura markup itself is not Apex coverage." },
        { common: "Lightning Page", type: "FlexiPage", member: "Invoice_Record_Page", need: "when needed", why: "If the component was added in App Builder, the placement lives on the FlexiPage, not in the Aura folder." }
      ]
    },
    {
      id: "apex-class",
      commonName: "Apex Class",
      orgBrowser: "Apex Classes",
      metadataType: "ApexClass",
      folder: "force-app/main/default/classes/",
      file: "InvoiceService.cls and InvoiceService.cls-meta.xml",
      pathNote: "Always retrieve and deploy the pair. A .cls file without the -meta.xml is ignored or rejected.",
      category: "Apex & Automation",
      member: "InvoiceService",
      summary: "One class file is one metadata member. Tests, the trigger that calls it, and the permission to run it are not inside the class.",
      related: [
        { common: "Test Class", type: "ApexClass", member: "InvoiceServiceTest", need: "required", why: "Production requires 75% overall Apex coverage and passing tests. A new class with no test of its own can drop the org under 75% or fail a RunSpecifiedTests deploy, which measures the Apex in the payload." },
        { common: "Permission Set (Apex access)", type: "PermissionSet", member: "Invoice_Apex_Access", need: "when needed", why: "Classes that are not global and are called from Lightning, Flows, or other entry points need classAccesses. Classes used only from a trigger running in system mode often do not need a user-level grant. Invocable and @AuraEnabled classes do." },
        { common: "Apex Trigger", type: "ApexTrigger", member: "InvoiceTrigger", need: "when needed", why: "If this class is the trigger handler, deploy the trigger with it. A handler alone does not run." }
      ]
    },
    {
      id: "apex-trigger",
      commonName: "Apex Trigger",
      orgBrowser: "Apex Triggers",
      metadataType: "ApexTrigger",
      folder: "force-app/main/default/triggers/",
      file: "InvoiceTrigger.trigger and InvoiceTrigger.trigger-meta.xml",
      pathNote: "The meta XML sets the API version and Active status. The .trigger file holds the events (before insert, after update, and so on).",
      category: "Apex & Automation",
      member: "InvoiceTrigger",
      summary: "Every trigger in a production deploy needs coverage above 0%, even when the org is already at 75%. The handler and its test are separate classes.",
      related: [
        { common: "Handler Class", type: "ApexClass", member: "InvoiceTriggerHandler", need: "required", why: "The usual pattern keeps logic in a handler class. The trigger file only delegates. Deploying the trigger without the handler fails to compile." },
        { common: "Test Class", type: "ApexClass", member: "InvoiceTriggerHandlerTest", need: "required", why: "The test must perform DML that fires the trigger. A test that never touches the object leaves the trigger at 0% and production rejects the deploy." },
        { common: "Permission Set", type: "PermissionSet", member: "Invoice_Apex_Access", need: "when needed", why: "Triggers run in system mode and do not need class access for the DML user. Include a permission set when the handler is also invocable, AuraEnabled, or called from a screen the user runs." },
        { common: "Custom Object", type: "CustomObject", member: "Invoice__c", need: "required", why: "The trigger is bound to an object. The object and the fields the handler reads must be in the target org." }
      ]
    },
    {
      id: "flow",
      commonName: "Flow",
      orgBrowser: "Flows",
      metadataType: "Flow",
      folder: "force-app/main/default/flows/",
      file: "Invoice_After_Save.flow-meta.xml",
      pathNote: "The file includes the flow version you retrieved. Active status is in the flow metadata on current API versions. Flow tests are not inside this file.",
      category: "Apex & Automation",
      member: "Invoice_After_Save",
      summary: "A record-triggered or autolaunched flow is one Flow member. Apex actions, email alerts, templates, notification types, and flow tests are other types. Production blocks a flow deploy when active autolaunched and record-triggered flow coverage is under 75%.",
      related: [
        { common: "Invocable Apex", type: "ApexClass", member: "InvoiceInvocable", need: "when needed", why: "An Apex Action on the canvas stores the class name only. The class is ApexClass. Include its test class in the same deploy so the new Apex is covered." },
        { common: "Invocable Test", type: "ApexClass", member: "InvoiceInvocableTest", need: "when needed", why: "Flow tests do not count as Apex coverage. The invocable class still needs an Apex test for the 75% Apex rule." },
        { common: "Workflow Email Alert", type: "WorkflowAlert", member: "Invoice__c.Invoice_Email_Alert", need: "when needed", why: "A Send Email action that points at an existing alert uses WorkflowAlert on the object (Object.AlertName). The alert is stored in the object workflow file, not in the flow." },
        { common: "Email Template", type: "EmailTemplate", member: "unfiled$public/Invoice_Notice", need: "when needed", why: "Email alerts and email actions reference a template by folder and name. The template is EmailTemplate metadata. unfiled$public is the public unfiled folder." },
        { common: "Custom Notification Type", type: "CustomNotificationType", member: "Invoice_Update", need: "when needed", why: "A custom notification action resolves a Custom Notification Type. If that type is missing, the action cannot send, even though the flow itself deployed." },
        { common: "Flow Test", type: "FlowTest", member: "Invoice_After_Save_Test", need: "required", why: "Production flow coverage is the share of active autolaunched, schedule-triggered, and record-triggered flows that have a passing flow test. Screen flows are outside that percentage. Deploy the FlowTest with the flow or the org can fall under 75% and the deploy is blocked." }
      ]
    },
    {
      id: "flow-test",
      commonName: "Flow Test",
      orgBrowser: "Flow Tests",
      metadataType: "FlowTest",
      folder: "force-app/main/default/flowtests/",
      file: "Invoice_After_Save_Test.flowTest-meta.xml",
      pathNote: "Created in Flow Builder with New Test, or written as FlowTest metadata. A failed test does not count as coverage.",
      category: "Apex & Automation",
      member: "Invoice_After_Save_Test",
      summary: "Flow tests prove an autolaunched or record-triggered flow. They are not Apex tests and they do not cover a trigger.",
      related: [
        { common: "Flow", type: "Flow", member: "Invoice_After_Save", need: "required", why: "The test points at a flow API name. Deploy the flow in the same payload as a new test, or the test has no flow to run." },
        { common: "Custom Object", type: "CustomObject", member: "Invoice__c", need: "when needed", why: "Record-triggered flow tests create or update the object. The object and fields used in the test data must exist." }
      ]
    },
    {
      id: "cmdt",
      commonName: "Custom Metadata Type",
      orgBrowser: "Custom Objects (__mdt suffix)",
      metadataType: "CustomObject",
      folder: "force-app/main/default/objects/API_Setting__mdt/",
      file: "API_Setting__mdt.object-meta.xml",
      pathNote: "The type is a custom object ending in __mdt. Records of that type are CustomMetadata, not rows of this object file.",
      category: "Data Model",
      member: "API_Setting__mdt",
      summary: "A custom metadata type deploys as CustomObject. The records you edited in Manage Records are a second type, CustomMetadata, and a layout for the type is a third.",
      related: [
        { common: "Custom Metadata Record", type: "CustomMetadata", member: "API_Setting__mdt.Default", need: "required", why: "Records are CustomMetadata members named Type__mdt.Record. The file name drops the __mdt suffix: customMetadata/API_Setting.Default.md-meta.xml. Deploying the type without the records leaves the feature with an empty setup." },
        { common: "Page Layout", type: "Layout", member: "API_Setting__mdt-API Setting Layout", need: "when needed", why: "The layout admins see when they edit a record is Layout metadata. It does not travel with the __mdt object automatically when you retrieve only selected pieces, and a record deploy does not include it." },
        { common: "Custom Field", type: "CustomField", member: "API_Setting__mdt.Endpoint__c", need: "required", why: "Fields on the type live under the __mdt object, the same way as on a normal custom object. A record that sets Endpoint__c fails if the field is not in the target." }
      ]
    },
    {
      id: "custom-metadata-record",
      commonName: "Custom Metadata Record",
      orgBrowser: "Custom Metadata",
      metadataType: "CustomMetadata",
      folder: "force-app/main/default/customMetadata/",
      file: "API_Setting.Default.md-meta.xml",
      pathNote: "CLI member keeps __mdt (API_Setting__mdt.Default). The file name omits it (API_Setting.Default.md-meta.xml).",
      category: "Data Model",
      member: "API_Setting__mdt.Default",
      summary: "These are metadata, so they deploy with the project. They are not data-loader rows. Protected records in a managed package are not visible to subscribers.",
      related: [
        { common: "Custom Metadata Type", type: "CustomObject", member: "API_Setting__mdt", need: "required", why: "The record's type and fields must exist before or in the same deploy as the record." },
        { common: "Page Layout", type: "Layout", member: "API_Setting__mdt-API Setting Layout", need: "when needed", why: "Include the layout when admins in the target org should see the same fields when they edit the record." }
      ]
    },
    {
      id: "connected-app",
      commonName: "Connected App",
      orgBrowser: "Connected Apps",
      metadataType: "ConnectedApp",
      folder: "force-app/main/default/connectedApps/",
      file: "My_Integration.connectedApp-meta.xml",
      pathNote: "OAuth callback URLs and scopes are in the file. The consumer secret is not. New connected apps are often blocked on deploy; External Client App (ExternalClientApp) is the newer model.",
      category: "Integration",
      member: "My_Integration",
      summary: "Retrieve a connected app to see its OAuth policy. Do not expect to clone the secret into another org by deploying the XML. Many orgs reject creation of connected apps through the Metadata API.",
      related: [
        { common: "Permission Set", type: "PermissionSet", member: "Integration_User", need: "when needed", why: "Admin-approved users and the profiles or permission sets allowed to use the app are part of making the OAuth flow work. The permission set is still its own metadata." },
        { common: "Remote Site Setting", type: "RemoteSiteSetting", member: "Integration_Callback_Host", need: "when needed", why: "If Apex calls back to the same partner host, that callout needs a Remote Site Setting or a Named Credential. The connected app file does not allowlist callouts." },
        { common: "Named Credential", type: "NamedCredential", member: "My_API", need: "when needed", why: "A connected app is inbound OAuth (a client logs into Salesforce). A named credential is outbound (Salesforce logs into another system). Integrations often need both, and they are different types." }
      ]
    },
    {
      id: "experience-cloud",
      commonName: "Experience Cloud Site",
      orgBrowser: "Experience Bundles",
      metadataType: "ExperienceBundle",
      folder: "force-app/main/default/experiences/",
      file: "customers1/ plus customers1.site-meta.xml",
      pathNote: "The bundle folder holds routes, views, themes, and config. Newer enhanced LWR sites use DigitalExperienceBundle instead of ExperienceBundle. Retrieve the type your site actually uses.",
      category: "Experience Cloud",
      member: "customers1",
      summary: "An Experience Cloud site is several metadata types that share a name. The bundle number (customers1) and the network name (customers) are related and easy to mix up. Retrieving only the bundle leaves the network, site, and navigation behind.",
      related: [
        { common: "Network", type: "Network", member: "customers", need: "required", why: "Network is the site record: status, email settings, and the link to the bundle. Without it the bundle has pages and no site." },
        { common: "Custom Site", type: "CustomSite", member: "customers", need: "required", why: "CustomSite holds site-level settings such as the URL prefix and clickjack protection. It lives under sites/, not inside the experience folder." },
        { common: "Navigation Menu", type: "NavigationMenu", member: "Default_Navigation", need: "required", why: "The menu visitors see is NavigationMenu metadata. It does not live inside the experience view JSON. A site deploy without it comes up with an empty or default menu." }
      ]
    },
    {
      id: "sharing-rules",
      commonName: "Sharing Rules",
      orgBrowser: "Sharing Rules",
      metadataType: "SharingRules",
      folder: "force-app/main/default/sharingRules/",
      file: "Invoice__c.sharingRules-meta.xml",
      pathNote: "One file per object contains criteria rules and owner rules. Member names for a single rule look like Invoice__c.Share_With_Billing.",
      category: "Security & Access",
      member: "Invoice__c",
      summary: "Sharing rules open records beyond the role hierarchy. They are not on the custom object. Criteria rules and owner-based rules can also be retrieved as their own types.",
      related: [
        { common: "Criteria-Based Sharing Rule", type: "SharingCriteriaRule", member: "Invoice__c.Share_With_Billing", need: "required", why: "Use this member when you want one criteria rule instead of every rule on the object. The rule references fields, so those fields must exist." },
        { common: "Owner-Based Sharing Rule", type: "SharingOwnerRule", member: "Invoice__c.Share_From_Sales", need: "when needed", why: "Owner rules share from a role or group to another role or group. They are a different metadata type from criteria rules, even though they share the same file in source format." },
        { common: "Public Group", type: "Group", member: "Billing_Users", need: "when needed", why: "If the rule shares to a public group, that Group must exist in the target org. Group membership (which users) is inside the group file, but user records themselves are data and do not deploy." },
        { common: "Custom Object", type: "CustomObject", member: "Invoice__c", need: "required", why: "The object's sharing model (ReadWrite, Private, ControlledByParent) lives on the CustomObject. A sharing rule on a public-read object is not doing what you think, and the object must exist first." }
      ]
    },
    {
      id: "approval-process",
      commonName: "Approval Process",
      orgBrowser: "Approval Processes",
      metadataType: "ApprovalProcess",
      folder: "force-app/main/default/approvalProcesses/",
      file: "Invoice__c.Invoice_Approval.approvalProcess-meta.xml",
      pathNote: "Member format is Object.ProcessName. Entry criteria, steps, and initial submitters are inside this file.",
      category: "Apex & Automation",
      member: "Invoice__c.Invoice_Approval",
      summary: "An approval process references fields, queues, and email templates that are not inside the process file. Deploying the process alone fails when any of those names are missing.",
      related: [
        { common: "Custom Object and Fields", type: "CustomObject", member: "Invoice__c", need: "required", why: "Entry criteria and approval steps reference the object and its fields. Include the field members in the same retrieve when they are new." },
        { common: "Queue", type: "Queue", member: "Billing_Queue", need: "when needed", why: "A step assigned to a queue stores the queue name. The queue is Queue metadata and must include Invoice__c in its supported objects." },
        { common: "Email Template", type: "EmailTemplate", member: "unfiled$public/Invoice_Approval", need: "when needed", why: "Approval assignment and response emails point at EmailTemplate members. The template text is not copied into the approval process XML." }
      ]
    },
    {
      id: "assignment-rules",
      commonName: "Assignment Rules",
      orgBrowser: "Assignment Rules",
      metadataType: "AssignmentRules",
      folder: "force-app/main/default/assignmentRules/",
      file: "Case.assignmentRules-meta.xml",
      pathNote: "One file per object (Case or Lead). All rules for that object are in the file. The active rule is flagged inside it.",
      category: "Apex & Automation",
      member: "Case",
      summary: "Case and Lead assignment rules route new records. The rule file names queues and email templates; it does not contain them.",
      related: [
        { common: "Queue", type: "Queue", member: "Support_Queue", need: "required", why: "Most assignment rules set the owner to a queue. Deploy the queue, with Case or Lead listed as a supported object, or the rule deploy cannot resolve the owner." },
        { common: "Email Template", type: "EmailTemplate", member: "unfiled$public/Case_Assigned", need: "when needed", why: "A rule can notify the new owner with an email template. Include that EmailTemplate member." },
        { common: "Custom Field", type: "CustomField", member: "Case.Product__c", need: "when needed", why: "Rule criteria that filter on a custom field need that field in the target org." }
      ]
    },
    {
      id: "platform-event",
      commonName: "Platform Event",
      orgBrowser: "Custom Objects (__e suffix)",
      metadataType: "CustomObject",
      folder: "force-app/main/default/objects/Invoice_Event__e/",
      file: "Invoice_Event__e.object-meta.xml",
      pathNote: "Platform events are custom objects ending in __e. There is no separate PlatformEvent metadata type. Fields live under fields/.",
      category: "Integration",
      member: "Invoice_Event__e",
      summary: "Publishing an event is metadata plus Apex. The event object does not include the trigger that subscribes to it. High-volume subscribers may also use PlatformEventSubscriberConfig, which is a further type.",
      related: [
        { common: "Event Field", type: "CustomField", member: "Invoice_Event__e.Invoice_Id__c", need: "required", why: "Publishers set custom fields on the event. Those fields are CustomField members under the __e object. Retrieving the object in source format writes them; list them when you build a manifest by hand." },
        { common: "Apex Trigger", type: "ApexTrigger", member: "InvoiceEventTrigger", need: "when needed", why: "An after-insert trigger on the event is the Apex subscriber. It is ApexTrigger, not part of the event object." },
        { common: "Handler Class", type: "ApexClass", member: "InvoiceEventTriggerHandler", need: "when needed", why: "Subscriber logic belongs in a handler class. The event object retrieve does not include it." },
        { common: "Test Class", type: "ApexClass", member: "InvoiceEventTriggerTest", need: "when needed", why: "Publish the event in a test so the trigger has coverage above 0%. Event triggers follow the same production rule as object triggers." }
      ]
    },
    {
      id: "permission-set",
      commonName: "Permission Set",
      orgBrowser: "Permission Sets",
      metadataType: "PermissionSet",
      folder: "force-app/main/default/permissionsets/",
      file: "Invoice_Access.permissionset-meta.xml",
      pathNote: "Holds object permissions, FLS, class access, tab settings, app visibility, custom permissions, and external credential principal access.",
      category: "Security & Access",
      member: "Invoice_Access",
      summary: "Permission sets are the safe way to move access between orgs. A named retrieve of one set returns that set. Do not use a wildcard: it downloads every permission set in the org.",
      related: [
        { common: "Custom Object", type: "CustomObject", member: "Invoice__c", need: "required", why: "Object and field permissions reference objects and fields. Deploy the object and fields with the set or those permissions are dropped or the deploy fails." },
        { common: "Apex Class", type: "ApexClass", member: "InvoiceService", need: "when needed", why: "classAccesses entries point at Apex classes. Include the classes the set enables." },
        { common: "External Credential", type: "ExternalCredential", member: "My_API_Auth", need: "when needed", why: "If the set grants a principal, the External Credential and that principal must exist in the target before the permission set can reference them." }
      ]
    },
    {
      id: "permission-set-group",
      commonName: "Permission Set Group",
      orgBrowser: "Permission Set Groups",
      metadataType: "PermissionSetGroup",
      folder: "force-app/main/default/permissionsetgroups/",
      file: "Billing_Team.permissionsetgroup-meta.xml",
      pathNote: "The group lists permission set API names. Muting is a separate muting permission set.",
      category: "Security & Access",
      member: "Billing_Team",
      summary: "A permission set group is a bundle of permission sets plus an optional mute. Retrieving the group does not retrieve the permission sets it names.",
      related: [
        { common: "Permission Set", type: "PermissionSet", member: "Invoice_Access", need: "required", why: "The group only stores names. Each permission set is its own file under permissionsets/. Deploy those sets or the group points at missing sets." },
        { common: "Muting Permission Set", type: "MutingPermissionSet", member: "Billing_Team_Muted", need: "when needed", why: "Mutes remove permissions inherited from the grouped sets. The file lives in mutingpermissionsets/ and the type is MutingPermissionSet. Skip it only when the group has no mute." }
      ]
    },
    {
      id: "queue",
      commonName: "Queue",
      orgBrowser: "Queues",
      metadataType: "Queue",
      folder: "force-app/main/default/queues/",
      file: "Billing_Queue.queue-meta.xml",
      pathNote: "The file lists supported objects (QueueSobject) and members. User members are usernames and often differ between orgs.",
      category: "Security & Access",
      member: "Billing_Queue",
      summary: "Queues own records for Case, Lead, and custom objects. The queue does not create the object, and membership of specific people does not travel cleanly if those users do not exist in the target.",
      related: [
        { common: "Custom Object", type: "CustomObject", member: "Invoice__c", need: "required", why: "A queue that supports Invoice__c requires that object. The supported-object list is inside the queue XML, but the object itself is CustomObject." },
        { common: "Public Group", type: "Group", member: "Billing_Users", need: "when needed", why: "Queues can include public groups as members. Retrieve the Group so the membership still resolves." },
        { common: "Assignment Rules", type: "AssignmentRules", member: "Case", need: "when needed", why: "If the queue exists so an assignment rule can set the owner, retrieve the assignment rules too or the routing you tested does not move." }
      ]
    },
    {
      id: "public-group",
      commonName: "Public Group",
      orgBrowser: "Public Groups",
      metadataType: "Group",
      folder: "force-app/main/default/groups/",
      file: "Billing_Users.group-meta.xml",
      pathNote: "Org Browser says Public Groups. The CLI type is Group, not PublicGroup. Roles, users, and nested groups are members inside the file.",
      category: "Security & Access",
      member: "Billing_Users",
      summary: "Public groups are used by sharing rules, folder access, and queues. User members are org-specific. A deploy can succeed and still not contain the same people.",
      related: [
        { common: "Sharing Rules", type: "SharingRules", member: "Invoice__c", need: "when needed", why: "Groups are usually retrieved because a sharing rule targets them. Include the sharing rule file so the access grant actually moves." },
        { common: "Queue", type: "Queue", member: "Billing_Queue", need: "when needed", why: "Include the queue when the group is a queue member rather than a sharing target." }
      ]
    },
    {
      id: "profile",
      commonName: "Profile",
      orgBrowser: "Profiles",
      metadataType: "Profile",
      folder: "force-app/main/default/profiles/",
      file: "Sales User.profile-meta.xml",
      pathNote: "Standard profiles use their name (Admin). Custom profiles use the profile name, spaces included. Prefer permission sets for anything you deploy often.",
      category: "Security & Access",
      member: "Sales User",
      summary: "Profiles are large and org-specific. A profile retrieved in a manifest that also lists a few objects comes back trimmed to those objects. Deploying that partial file is a common way to change more access than you planned. Do not wildcard Profile.",
      related: [
        { common: "Custom Object", type: "CustomObject", member: "Invoice__c", need: "required", why: "Retrieve the objects you care about in the same command so the profile XML contains their object and field permissions. A profile file with no object context is a poor source of FLS." },
        { common: "Page Layout", type: "Layout", member: "Invoice__c-Invoice Layout", need: "when needed", why: "Layout assignments are stored on the profile. Include the layout in the same retrieve when you need those assignments." },
        { common: "Custom Tab", type: "CustomTab", member: "Invoice__c", need: "when needed", why: "Tab visibility is on the profile. Include the tab in the same retrieve when you need tabSettings for it." }
      ]
    },
    {
      id: "report",
      commonName: "Report",
      orgBrowser: "Reports",
      metadataType: "Report",
      folder: "force-app/main/default/reports/Sales_Reports/",
      file: "Invoices_This_Quarter.report-meta.xml",
      pathNote: "Member format is Folder/ReportName. The public unfiled folder is unfiled$public. Folder API names use underscores, not spaces.",
      category: "Analytics",
      member: "Sales_Reports/Invoices_This_Quarter",
      summary: "A report stores columns, filters, and the report type. It does not store the custom fields or a custom report type it depends on. Dashboards that show the report are separate.",
      related: [
        { common: "Report Folder", type: "ReportFolder", member: "Sales_Reports", need: "required", why: "A report in a custom folder needs that folder in the target org. The folder metadata is ReportFolder. unfiled$public already exists and should not be deployed as a new folder." },
        { common: "Custom Report Type", type: "ReportType", member: "Invoices_with_Lines", need: "when needed", why: "Reports built on a custom report type fail if the ReportType metadata is missing. Standard report types (Accounts, Opportunities) do not need a ReportType retrieve." },
        { common: "Custom Field", type: "CustomField", member: "Invoice__c.Status__c", need: "when needed", why: "Columns and filters that use a custom field need that field deployed first." },
        { common: "Dashboard", type: "Dashboard", member: "Sales_Dashboards/Invoice_Overview", need: "when needed", why: "If you changed the report that a dashboard component uses, retrieve the dashboard too. The dashboard does not come down with the report." }
      ]
    },
    {
      id: "dashboard",
      commonName: "Dashboard",
      orgBrowser: "Dashboards",
      metadataType: "Dashboard",
      folder: "force-app/main/default/dashboards/Sales_Dashboards/",
      file: "Invoice_Overview.dashboard-meta.xml",
      pathNote: "Member format is Folder/DashboardName. Running user and folder access matter at runtime and are easy to miss.",
      category: "Analytics",
      member: "Sales_Dashboards/Invoice_Overview",
      summary: "A dashboard is a set of components that each point at a report. Retrieving the dashboard does not retrieve those reports.",
      related: [
        { common: "Report", type: "Report", member: "Sales_Reports/Invoices_This_Quarter", need: "required", why: "Each component stores a report folder and name. Deploy every report the dashboard uses or the component is empty in the target org." },
        { common: "Dashboard Folder", type: "DashboardFolder", member: "Sales_Dashboards", need: "required", why: "The folder must exist before the dashboard. DashboardFolder is the metadata type. Folder sharing is part of that folder metadata." },
        { common: "Report Folder", type: "ReportFolder", member: "Sales_Reports", need: "when needed", why: "Include the report folder when the reports themselves are new." }
      ]
    },
    {
      id: "email-template",
      commonName: "Email Template",
      orgBrowser: "Email Templates",
      metadataType: "EmailTemplate",
      folder: "force-app/main/default/email/unfiled$public/",
      file: "Invoice_Notice.email and Invoice_Notice.email-meta.xml",
      pathNote: "Lightning and classic templates use a body file plus -meta.xml. Member format is Folder/TemplateName. Custom folders are EmailFolder metadata.",
      category: "User Interface",
      member: "unfiled$public/Invoice_Notice",
      summary: "Flows, workflow alerts, and approval processes store the template name, not the template body. Retrieve the template or the email sends blank or the deploy cannot find it.",
      related: [
        { common: "Email Folder", type: "EmailFolder", member: "Invoice_Emails", need: "when needed", why: "Templates outside the public folder need an EmailFolder. Skip this for unfiled$public, which is built in." },
        { common: "Workflow Email Alert", type: "WorkflowAlert", member: "Invoice__c.Invoice_Email_Alert", need: "when needed", why: "If the template exists for a workflow alert or an approval email, retrieve the alert too so the link stays intact." },
        { common: "Static Resource", type: "StaticResource", member: "Email_Logo", need: "when needed", why: "Templates that reference an uploaded image or a static resource need that file deployed or the image breaks in the target org." }
      ]
    },
    {
      id: "remote-site",
      commonName: "Remote Site Setting",
      orgBrowser: "Remote Site Settings",
      metadataType: "RemoteSiteSetting",
      folder: "force-app/main/default/remoteSiteSettings/",
      file: "My_API_Host.remoteSite-meta.xml",
      pathNote: "The file contains the URL, whether it is active, and whether it disables protocol security. It does not contain credentials.",
      category: "Integration",
      member: "My_API_Host",
      summary: "Remote sites allowlist Apex and Visualforce callouts to a host. Named Credentials are the better allowlist when the callout should carry authentication. CSP Trusted Sites are the browser allowlist and are not a substitute.",
      related: [
        { common: "Named Credential", type: "NamedCredential", member: "My_API", need: "when needed", why: "Prefer a Named Credential for authenticated callouts. You can keep a Remote Site Setting for the token host or for older code that uses a raw HttpRequest endpoint." },
        { common: "CSP Trusted Site", type: "CspTrustedSite", member: "My_API_Browser", need: "when needed", why: "Add a CSP Trusted Site only when Lightning or Visualforce in the browser contacts the host. A remote site does not relax CSP." }
      ]
    },
    {
      id: "csp-trusted-site",
      commonName: "CSP Trusted Site",
      orgBrowser: "CSP Trusted Sites",
      metadataType: "CspTrustedSite",
      folder: "force-app/main/default/cspTrustedSites/",
      file: "My_API_Browser.cspTrustedSite-meta.xml",
      pathNote: "Directives (connect-src, img-src, frame-src, and others) are in the file. This does not allow Apex callouts.",
      category: "Integration",
      member: "My_API_Browser",
      summary: "CSP Trusted Sites tell the browser which external hosts a Lightning page may contact. They are not Remote Site Settings.",
      related: [
        { common: "Lightning Web Component", type: "LightningComponentBundle", member: "invoicePanel", need: "when needed", why: "Include the component that calls the host so the feature that needs the CSP entry moves with it." },
        { common: "Remote Site Setting", type: "RemoteSiteSetting", member: "My_API_Host", need: "when needed", why: "If the same host is also called from Apex, add the remote site or a named credential. CSP does not cover server-side callouts." }
      ]
    },
    {
      id: "global-value-set",
      commonName: "Global Value Set",
      orgBrowser: "Global Value Sets",
      metadataType: "GlobalValueSet",
      folder: "force-app/main/default/globalValueSets/",
      file: "Invoice_Status.globalValueSet-meta.xml",
      pathNote: "Restricted picklists point at this developer name. The values are not copied onto each field.",
      category: "Data Model",
      member: "Invoice_Status",
      summary: "A global value set is shared by many picklist fields. Retrieving a field does not always give you a complete, deployable copy of the shared values. Retrieve the value set itself.",
      related: [
        { common: "Custom Field", type: "CustomField", member: "Invoice__c.Status__c", need: "required", why: "Deploy the picklist fields that use the value set, or the values exist and nothing on the object uses them. The field metadata references the global value set by name." },
        { common: "Permission Set (FLS)", type: "PermissionSet", member: "Invoice_Access", need: "when needed", why: "A new picklist field still needs field-level security before users can see it." },
        { common: "Page Layout", type: "Layout", member: "Invoice__c-Invoice Layout", need: "when needed", why: "Place the picklist on the layouts where users edit it." }
      ]
    },
    {
      id: "static-resource",
      commonName: "Static Resource",
      orgBrowser: "Static Resources",
      metadataType: "StaticResource",
      folder: "force-app/main/default/staticresources/",
      file: "InvoicePanelAssets.resource-meta.xml plus the file or folder of content",
      pathNote: "The meta XML sets cache control and content type. The body sits beside it (for example a .js, .png, .zip, or a directory).",
      category: "User Interface",
      member: "InvoicePanelAssets",
      summary: "Static resources are files the platform serves. LWC and Visualforce reference them by name. The component bundle does not contain the resource.",
      related: [
        { common: "Lightning Web Component", type: "LightningComponentBundle", member: "invoicePanel", need: "when needed", why: "Retrieve the component that calls the resource so the import and the file stay in sync." },
        { common: "Permission Set", type: "PermissionSet", member: "Invoice_Panel_Access", need: "when needed", why: "The resource is visible with the page that uses it. Include the permission set that exposes that page's Apex and tab when you are moving the whole feature." }
      ]
    },
    {
      id: "custom-label",
      commonName: "Custom Label",
      orgBrowser: "Custom Labels",
      metadataType: "CustomLabel",
      folder: "force-app/main/default/labels/",
      file: "CustomLabels.labels-meta.xml",
      pathNote: "Every label in the retrieve is written into this one file. The member name is the label API name, not the file name. Translations are Translations metadata, a different type.",
      category: "User Interface",
      member: "InvoicePanel_Title",
      summary: "Labels are shared strings for Apex, LWC, and Visualforce. One label is not one file. Be careful when deploying the labels file so you do not overwrite translations you did not mean to include.",
      related: [
        { common: "Lightning Web Component", type: "LightningComponentBundle", member: "invoicePanel", need: "when needed", why: "Include the component or Apex that references the label so the string and the caller move together." },
        { common: "Translations", type: "Translations", member: "es", need: "when needed", why: "Translated values are Translations members (a language code such as es or fr). They do not live inside CustomLabels.labels-meta.xml." }
      ]
    },
    {
      id: "notification-type",
      commonName: "Custom Notification Type",
      orgBrowser: "Custom Notification Types",
      metadataType: "CustomNotificationType",
      folder: "force-app/main/default/notificationtypes/",
      file: "Invoice_Update.notiftype-meta.xml",
      pathNote: "Desktop and mobile flags are in this file. The flow or Apex that sends the notification is not.",
      category: "Apex & Automation",
      member: "Invoice_Update",
      summary: "Custom notifications need a type before a flow or Apex can send one. The type is not part of the flow file.",
      related: [
        { common: "Flow", type: "Flow", member: "Invoice_After_Save", need: "when needed", why: "Retrieve the flow whose notification action uses this type." },
        { common: "Apex Class", type: "ApexClass", member: "InvoiceNotifier", need: "when needed", why: "Apex that sends a Messaging.CustomNotification references the type by developer name. Include that class and its test." }
      ]
    },
    {
      id: "workflow",
      commonName: "Workflow Rule",
      orgBrowser: "Workflows",
      metadataType: "Workflow",
      folder: "force-app/main/default/workflows/",
      file: "Invoice__c.workflow-meta.xml",
      pathNote: "Rules, field updates, tasks, outbound messages, and email alerts for one object share this file. You can also retrieve a single alert as WorkflowAlert.",
      category: "Apex & Automation",
      member: "Invoice__c",
      summary: "Classic workflow still deploys, but new automation should be a Flow. If a flow or an approval process sends a workflow email alert, you still need this metadata.",
      related: [
        { common: "Workflow Email Alert", type: "WorkflowAlert", member: "Invoice__c.Invoice_Email_Alert", need: "required", why: "Alerts are addressable as WorkflowAlert with the member Object.AlertName. They are stored in the object's workflow file. Include the alert when a flow action points at it." },
        { common: "Email Template", type: "EmailTemplate", member: "unfiled$public/Invoice_Notice", need: "required", why: "The alert references a template. Deploy the template or the alert deploy fails." },
        { common: "Custom Object", type: "CustomObject", member: "Invoice__c", need: "required", why: "Workflow rules and field updates are bound to an object and its fields." }
      ]
    }
  ];

  function bundleItems(entry) {
    var items = [
      {
        common: entry.commonName,
        type: entry.metadataType,
        member: entry.member,
        need: "required",
        why: entry.summary
      }
    ];
    return items.concat(entry.related || []);
  }

  function buildRetrieveCommand(entry) {
    var pieces = ["sf project retrieve start"];
    bundleItems(entry).forEach(function (item) {
      pieces.push("--metadata " + quoteArg(item.type + ":" + item.member));
    });
    pieces.push("--target-org myOrg");
    return pieces.join(" ");
  }

  function apiVersion() {
    var input = document.getElementById("api-version");
    var value = input ? String(input.value).trim() : "66.0";
    return /^\d+\.\d+$/.test(value) ? value : "66.0";
  }

  function buildPackageXml(entry) {
    var blocks = bundleItems(entry).map(function (item) {
      return (
        "    <types>\n" +
        "        <members>" + escapeXml(item.member) + "</members>\n" +
        "        <name>" + escapeXml(item.type) + "</name>\n" +
        "    </types>"
      );
    });
    return (
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<Package xmlns="http://soap.sforce.com/2006/04/metadata">\n' +
      blocks.join("\n") + "\n" +
      "    <version>" + escapeXml(apiVersion()) + "</version>\n" +
      "</Package>\n"
    );
  }

  function downloadText(filename, text) {
    var blob = new Blob([text], { type: "application/xml" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function entrySearchText(entry) {
    var parts = [
      entry.commonName,
      entry.orgBrowser,
      entry.metadataType,
      entry.folder,
      entry.file,
      entry.pathNote || "",
      entry.category,
      entry.member,
      entry.summary
    ];
    (entry.related || []).forEach(function (item) {
      parts.push(item.common, item.type, item.member, item.need, item.why);
    });
    return parts.join(" ").toLowerCase();
  }

  function renderCatalog() {
    var body = document.getElementById("metadata-body");
    if (!body) return;
    var html = [];
    CATALOG.forEach(function (entry) {
      html.push(
        '<tr class="meta-row" data-id="' + escapeHtml(entry.id) + '" data-category="' + escapeHtml(entry.category) + '" data-search="' + escapeHtml(entrySearchText(entry)) + '">' +
        "<td><strong>" + escapeHtml(entry.commonName) + "</strong><span class=\"cat-label\">" + escapeHtml(entry.category) + "</span></td>" +
        "<td>" + escapeHtml(entry.orgBrowser) + "</td>" +
        "<td><code>" + escapeHtml(entry.metadataType) + "</code></td>" +
        '<td><span class="path">' + escapeHtml(entry.folder) + '</span><span class="path path-file">' + escapeHtml(entry.file) + "</span></td>" +
        '<td><button type="button" class="bundle-btn" aria-expanded="false" aria-controls="bundle-' + escapeHtml(entry.id) + '">▼ Related Bundle</button></td>' +
        "</tr>"
      );
      html.push(
        '<tr class="bundle-row" id="bundle-' + escapeHtml(entry.id) + '" data-parent="' + escapeHtml(entry.id) + '" hidden>' +
        '<td colspan="5"><div class="bundle" id="bundle-panel-' + escapeHtml(entry.id) + '"></div></td></tr>'
      );
    });
    body.innerHTML = html.join("");
    fillCategoryFilter();
    fillCategoryToc();
    applyMetadataFilter();
  }

  function fillBundlePanel(entry) {
    var panel = document.getElementById("bundle-panel-" + entry.id);
    if (!panel || panel.dataset.filled === "1") return;
    var items = bundleItems(entry);
    var list = items.map(function (item) {
      var badgeClass = item.need === "when needed" ? "badge optional" : "badge";
      var badgeText = item.need === "when needed" ? "When needed" : "Required";
      return (
        "<li><div class=\"related-head\"><strong>" + escapeHtml(item.common) + "</strong><code>" +
        escapeHtml(item.type + ":" + item.member) + "</code><span class=\"" + badgeClass + "\">" +
        badgeText + "</span></div><p>" + escapeHtml(item.why) + "</p></li>"
      );
    }).join("");
    var command = buildRetrieveCommand(entry);
    var xml = buildPackageXml(entry);
    panel.innerHTML =
      "<p>" + escapeHtml(entry.summary) + "</p>" +
      (entry.pathNote ? '<p class="fine">' + escapeHtml(entry.pathNote) + "</p>" : "") +
      '<ul class="related-list">' + list + "</ul>" +
      "<h4>Retrieve this bundle</h4>" +
      "<p class=\"fine\">One line, so it pastes into Windows PowerShell, Command Prompt, and bash. Replace the example names and <code>myOrg</code>.</p>" +
      snippetHtml("CLI", "bash", command) +
      "<h4>package.xml</h4>" +
      snippetHtml("XML", "xml", xml) +
      '<div class="bundle-actions"><button type="button" class="btn btn-small download-btn" data-download="' + escapeHtml(entry.id) + '">⬇ Download package.xml</button></div>' +
      '<p class="fine">API version ' + escapeHtml(apiVersion()) + ". Change the version field above the table if your org uses another version. Avoid a wildcard member on PermissionSet or Profile.</p>";
    var codes = panel.querySelectorAll("code");
    var commandCode = panel.querySelectorAll("pre.code code")[0];
    var xmlCode = panel.querySelectorAll("pre.code code")[1];
    if (commandCode) setCodeText(commandCode, command, "bash");
    if (xmlCode) {
      xmlCode.setAttribute("data-package-for", entry.id);
      setCodeText(xmlCode, xml, "xml");
    }
    panel.dataset.filled = "1";
    void codes;
  }

  function refreshPackageXml() {
    CATALOG.forEach(function (entry) {
      var code = document.querySelector('code[data-package-for="' + entry.id + '"]');
      if (!code) return;
      setCodeText(code, buildPackageXml(entry), "xml");
    });
  }

  function findEntry(id) {
    for (var i = 0; i < CATALOG.length; i += 1) {
      if (CATALOG[i].id === id) return CATALOG[i];
    }
    return null;
  }

  function fillCategoryFilter() {
    var select = document.getElementById("meta-category");
    if (!select || select.dataset.ready === "1") return;
    var seen = {};
    CATALOG.forEach(function (entry) { seen[entry.category] = true; });
    Object.keys(seen).sort().forEach(function (category) {
      var option = document.createElement("option");
      option.value = category;
      option.textContent = category;
      select.appendChild(option);
    });
    select.dataset.ready = "1";
  }

  function fillCategoryToc() {
    var host = document.getElementById("toc-categories");
    if (!host) return;
    var seen = {};
    CATALOG.forEach(function (entry) { seen[entry.category] = true; });
    host.innerHTML = "";
    Object.keys(seen).sort().forEach(function (category) {
      var link = document.createElement("a");
      link.href = "#finder";
      link.textContent = category;
      link.dataset.categoryLink = category;
      host.appendChild(link);
    });
  }

  function applyMetadataFilter() {
    var search = document.getElementById("meta-search");
    var select = document.getElementById("meta-category");
    var count = document.getElementById("meta-count");
    if (!document.getElementById("metadata-body")) return;
    var query = search ? search.value.trim().toLowerCase() : "";
    var category = select ? select.value : "all";
    var rows = document.querySelectorAll(".meta-row");
    var shown = 0;
    rows.forEach(function (row) {
      var catOk = category === "all" || row.dataset.category === category;
      var textOk = !query || (row.dataset.search || "").indexOf(query) !== -1;
      var visible = catOk && textOk;
      row.hidden = !visible;
      var bundle = document.getElementById("bundle-" + row.dataset.id);
      if (!visible && bundle) bundle.hidden = true;
      if (visible) {
        row.classList.toggle("alt", shown % 2 === 1);
        shown += 1;
      } else {
        row.classList.remove("alt");
      }
    });
    if (count) {
      count.textContent = "Showing " + shown + " of " + CATALOG.length + " components.";
    }
  }

  function initMetadataMap() {
    if (!document.getElementById("metadata-body")) return;
    renderCatalog();
    var search = document.getElementById("meta-search");
    var select = document.getElementById("meta-category");
    var version = document.getElementById("api-version");
    var form = document.getElementById("metadata-filters");
    if (form) form.addEventListener("submit", function (event) { event.preventDefault(); });
    if (search) search.addEventListener("input", applyMetadataFilter);
    if (select) select.addEventListener("change", applyMetadataFilter);
    if (version) {
      version.addEventListener("input", function () {
        refreshPackageXml();
      });
    }
    document.getElementById("metadata-body").addEventListener("click", function (event) {
      var toggle = event.target.closest(".bundle-btn");
      if (!toggle) return;
      var row = toggle.closest(".meta-row");
      var bundle = document.getElementById("bundle-" + row.dataset.id);
      var open = toggle.getAttribute("aria-expanded") === "true";
      if (open) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "▼ Related Bundle";
        bundle.hidden = true;
        return;
      }
      fillBundlePanel(findEntry(row.dataset.id));
      toggle.setAttribute("aria-expanded", "true");
      toggle.textContent = "▲ Hide Bundle";
      bundle.hidden = false;
    });
    document.getElementById("metadata-body").addEventListener("click", function (event) {
      var button = event.target.closest("[data-download]");
      if (!button) return;
      var entry = findEntry(button.getAttribute("data-download"));
      if (!entry) return;
      downloadText("package-" + entry.id + ".xml", buildPackageXml(entry));
      toast("Downloaded package-" + entry.id + ".xml");
    });
    var toc = document.getElementById("toc-categories");
    if (toc) {
      toc.addEventListener("click", function (event) {
        var link = event.target.closest("[data-category-link]");
        if (!link || !select) return;
        select.value = link.getAttribute("data-category-link");
        applyMetadataFilter();
      });
    }
  }

  function initBuilder() {
    var form = document.getElementById("cli-builder");
    if (!form) return;
    var operation = document.getElementById("bld-operation");
    var method = document.getElementById("bld-method");
    var value = document.getElementById("bld-value");
    var org = document.getElementById("bld-org");
    var testLevel = document.getElementById("bld-test-level");
    var tests = document.getElementById("bld-tests");
    var testWrap = document.getElementById("bld-test-wrap");
    var testsWrap = document.getElementById("bld-tests-wrap");
    var output = document.getElementById("bld-output");
    var explain = document.getElementById("bld-explain");
    var valueLabel = document.getElementById("bld-value-label");

    function placeholderFor(methodValue) {
      if (methodValue === "manifest") return "manifest/package.xml";
      if (methodValue === "path") return "force-app/main/default/classes";
      return "ApexClass:InvoiceService, ApexClass:InvoiceServiceTest";
    }

    function build() {
      var op = operation.value;
      var how = method.value;
      var commandName = "sf project retrieve start";
      if (op === "deploy") commandName = "sf project deploy start";
      if (op === "validate") commandName = "sf project deploy validate";
      var raw = value.value.trim();
      var pieces = [commandName];
      if (how === "metadata") {
        var members = (raw || "ApexClass:MyClass").split(",");
        members.forEach(function (part) {
          var member = part.trim();
          if (!member) return;
          pieces.push("--metadata " + quoteArg(member));
        });
      } else if (how === "manifest") {
        pieces.push("--manifest " + quoteArg(raw || "manifest/package.xml"));
      } else {
        pieces.push("--source-dir " + quoteArg(raw || "force-app/main/default/classes"));
      }
      pieces.push("--target-org " + quoteArg((org.value.trim() || "myOrg")));
      var showTests = op !== "retrieve";
      testWrap.classList.toggle("hidden", !showTests);
      if (showTests) {
        pieces.push("--test-level " + testLevel.value);
        var specified = testLevel.value === "RunSpecifiedTests";
        testsWrap.classList.toggle("hidden", !specified);
        if (specified) {
          (tests.value || "MyClassTest").split(",").forEach(function (name) {
            var testName = name.trim();
            if (testName) pieces.push("--tests " + quoteArg(testName));
          });
        }
        pieces.push("--wait 30");
      } else {
        testsWrap.classList.add("hidden");
      }
      var command = pieces.join(" ");
      setCodeText(output, command, "bash");
      var meaning = "Retrieves the named metadata from the org into force-app, overwriting those local files.";
      if (op === "deploy") meaning = "Deploys local metadata to the org. Production rejects NoTestRun when the payload contains Apex.";
      if (op === "validate") meaning = "Dry run. Nothing is saved in the org. A successful job id can be passed to sf project deploy quick.";
      if (how === "manifest") meaning += " The manifest lists members; it does not contain the XML bodies.";
      if (how === "path") meaning += " Source path uses the components that already exist in that local folder.";
      explain.textContent = meaning;
    }

    function syncMethod() {
      valueLabel.textContent = method.value === "metadata" ? "Component (Type:Member)" : (method.value === "manifest" ? "Manifest path" : "Source path");
      if (!value.value) value.placeholder = placeholderFor(method.value);
      build();
    }

    ["change", "input"].forEach(function (type) {
      form.addEventListener(type, function (event) {
        if (event.target === method) syncMethod();
        else build();
      });
    });
    document.getElementById("bld-reset").addEventListener("click", function () {
      operation.value = "retrieve";
      method.value = "metadata";
      value.value = "NamedCredential:My_API, ExternalCredential:My_API_Auth, PermissionSet:My_API_Access, RemoteSiteSetting:My_API_Host, CspTrustedSite:My_API_Browser";
      org.value = "myOrg";
      testLevel.value = "RunLocalTests";
      tests.value = "InvoiceServiceTest";
      syncMethod();
    });
    value.placeholder = placeholderFor(method.value);
    build();
  }

  function init() {
    initThemes();
    initNav();
    initCopy();
    paintAllCode(document);
    initTocSpy();
    initBuilder();
    initMetadataMap();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

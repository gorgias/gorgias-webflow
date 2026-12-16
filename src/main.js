// scripts belows requires Jquery or are not crucial for website work

// Stub must be defined before Webflow.push() so it's in place when w-embed scripts run hbspt.forms.create().
// Guards both cases: hbspt undefined (full block) and hbspt.forms undefined (forms script blocked, tracking script allowed).
if (!window.hbspt) {
    window.hbspt = { forms: { create: function() {} } };
} else if (!window.hbspt.forms) {
    window.hbspt.forms = { create: function() {} };
}

const path = window.location.pathname;
// Capture currentScript at top level — it's null inside deferred callbacks like Webflow.push()
const currentScriptUrl = document.currentScript && document.currentScript.src;

var Webflow = Webflow || [];
Webflow.push(function () {
    var url = window.location.href;
    var isDebug = url.includes('debug=gorgias');

    // this main.js file is fetched with GET https://cdn.jsdelivr.net/gh/gorgias/gorgias-webflow@COMMITHASH/src/main.min.js
    const splits = (currentScriptUrl || "").split("@");
    const version = splits.length === 2 ? splits[1].split("/")[0] : 'latest';
    const scriptBase = isDebug ? "http://127.0.0.1:5500" : "https://cdn.jsdelivr.net/gh/gorgias/gorgias-webflow@" + version;

    var minBase = isDebug ? "" : ".min";

    newScript(scriptBase + '/src/js/autocompletefields'+minBase+'.js','body',1);
    newScript(scriptBase + '/src/js/cta-url-parameters'+minBase+'.js','body',1);
    newScript(scriptBase + '/src/js/scroll-tracking'+minBase+'.js','body',1);
    // newScript( 'https://js.na.chilipiper.com/marketing.js','body',1);
    newScript(scriptBase + '/src/js/schema'+minBase+'.js','body',1);
    // newScript(scriptBase + '/src/js/experiments'+minBase+'.js','body',1);
    newScript(scriptBase + '/src/js/get-started'+minBase+'.js','body',1);
    newStyle(scriptBase + '/src/css/all'+minBase+'.css','body');
    newStyle(scriptBase + '/src/css/global-styles'+minBase+'.css','head');
    newStyle(scriptBase + '/src/css/cookies'+minBase+'.css','body');
    newStyle(scriptBase + '/src/css/gorgias-chat'+minBase+'.css','head');
    newScript(scriptBase + '/src/js/gorgias-chat-launcher'+minBase+'.js','body',1);
    newScript(scriptBase + '/src/js/animation/navbar'+minBase+'.js','body', 1);

    // demo pages - load ChiliPiper only on /demo and /partner-demo pages
    if (path.includes('/demo') || path.includes('/partner-demo')) {
      newScript( 'https://gorgias.chilipiper.com/concierge-js/cjs/concierge.js','body',1);
      newStyle(scriptBase + '/src/css/chilipiper'+minBase+'.css','body');
    }

    // demo subpages - load demo.js on pages containing /demo/ (but not /demo itself)
    if (path.includes('/demo/') || path.includes('/demo-ads/') || path.includes('/partner-demo')) {
      newScript(scriptBase + '/src/js/demo'+minBase+'.js','body',1);
    }

    // Homepage scripts
    if (path === '/'){
      newScript(scriptBase + '/src/js/video-modal'+minBase+'.js','body', 1);
      newScript(scriptBase + '/src/js/animation/logo-grid'+minBase+'.js','body', 1);
      newScript(scriptBase + '/src/js/animation/auto-tabs'+minBase+'.js','body', 1);
    }


    // If page is not /cx-audit then load the following scripts 
    if (!path.includes('/cx-audit')) {
      // newScript(scriptBase + '/src/js/gorgiaschat'+minBase+'.js','body',1);
    }

    // If page is ai sales agent
    if (path.includes('/ai-sales-agent') || path.includes('/ai-shopping-assistant')) {
      newScript(scriptBase + '/src/js/animation/ai-sales-agent-hero'+minBase+'.js','body',1);
      newScript(scriptBase + '/src/js/ai-sales-agent'+minBase+'.js','body',1);
      newScript(scriptBase + '/src/js/scrolling'+minBase+'.js','body',1);
    }

    if ( path.includes('/comparison/')){
      newScript(scriptBase + '/src/js/competitors'+minBase+'.js','body', 1);
    }

    if (path.includes('choose-your-plan')){
       newScript(scriptBase + '/src/js/choose-your-plan'+minBase+'.js','body', 1);
       newScript(scriptBase + '/src/js/choose-your-plan-ui'+minBase+'.js','body', 1);
     }

    // // pricing page
    //  if ( path === '/pricing-test/pricing' || path === '/pages/template-long' 
    //    || path === '/pages/customer-service' || path === '/pages/ticketing-system' || path === '/pages/live-chat'
    //    || path === '/pages/helpdesk' || path === '/pages/crm' || path === '/wip/pricing') {
    //      // [Attributes by Finsweet] Mirrorclick
    //      newScript('https://cdn.jsdelivr.net/npm/@finsweet/attributes-mirrorclick@1/mirrorclick.js','body',1);
    //  }

    // [Attributes by Finsweet] CMS Combine. More info: https://finsweet.com/attributes/cms-combine
    if (
      path === '/partner-stories'
    ) {
        newScript('https://cdn.jsdelivr.net/npm/@finsweet/attributes-cmscombine@1/cmscombine.js','head',0);
    }

    // [Attributes by Finsweet] CMS Sort. More info: https://finsweet.com/attributes/cms-sort
    if (
      path === '/partner-stories'
    ) {
        newScript('https://cdn.jsdelivr.net/npm/@finsweet/attributes-cmssort@1/cmssort.js','head',0);
    }
     

    // blog pages
    if (path.includes('/blog/')) {
        // [Attributes by Finsweet] Code Highlight
        newScript('https://cdn.jsdelivr.net/npm/@finsweet/attributes-codehighlight@1/codehighlight.js','head',1);
        // [Attributes by Finsweet] Powerful Rich Text
        newScript('https://cdn.jsdelivr.net/npm/@finsweet/attributes-richtext@1/richtext.js','head',1);
        // Hubspot CTA
        newScript('https://js.hscta.net/cta/current.js','head',0);
        // [Attributes by Finsweet] Social Share
        newScript('https://cdn.jsdelivr.net/npm/@finsweet/attributes-socialshare@1/socialshare.js','head',1);
        // Images zoom in library
        newScript('https://cdn.jsdelivr.net/npm/medium-zoom@1.0.3/dist/medium-zoom.min.js','body',0);
        // custom code
        newStyle(scriptBase + '/src/css/blog'+minBase+'.css','body');
    }

    // product tour page
    if (path === '/product-tour'){
        newScript(scriptBase + '/src/js/producttour'+minBase+'.js','head',1)
    } 

      // partner referral page
      if (path === '/partner-referral'){
          newScript(scriptBase + '/src/js/partner-referral'+minBase+'.js','body',1)
      } 

      // events page
      if (path === '/events'){
          newScript(scriptBase + '/src/js/events'+minBase+'.js','body',1)
      } 

    // signup pages
    if (path.includes('signup-2') || path.includes('signup-3') ){
        newStyle('https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.13/css/intlTelInput.css','head');
        newScript('https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.13/js/intlTelInput.min.js','head',1);
        newStyle(scriptBase + '/src/css/signup'+minBase+'.css','body');
        newScript(scriptBase + '/src/js/phone-check'+minBase+'.js','body', 1);
    }
    // Check if the path is specifically for the French version of signup-2
    if (path.includes("/fr/signup-2")) {
      // Load the French version of the script to fr version
      newScript(scriptBase + "/src/js/signup-fr-2" + minBase + ".js", "head", 1);
    } else if (path.includes("/signup-2")) {
      // Load the default version of the script if not the French version
      newScript(scriptBase + "/src/js/signup-2" + minBase + ".js", "head", 1);
    } 
    
    else if (path.includes("/get-started-trial") || path.includes("/staging-signup") || path === "/signup" || path === "/signup-v2") {
       newScript(scriptBase + '/src/js/signup-3'+'.js','body', 1);
    }
   
    else if (path.includes("/signup/shopify")) {
        newScript(scriptBase + '/src/js/signup-shopify'+minBase+'.js','head', 1, "module");
    }

    // Check if product is automate
    if (path.includes('/products/automate')){
        newScript(scriptBase + '/src/js/automate'+minBase+'.js','body', 1);
        newScript(scriptBase + '/src/js/tool-roi-automate'+minBase+'.js','head', 1);
        newStyle(scriptBase + '/src/css/tool-roi-automate'+minBase+'.css','head');
        newScript(scriptBase + '/src/js/modal'+minBase+'.js','body', 1);
        newScript(scriptBase + '/src/js/testimonial'+minBase+'.js','body', 1);

    }

    // Check if product is voice
    if (path.includes('/wip/voice')){
        newScript(scriptBase + '/src/js/automate'+minBase+'.js','body', 1);
    }

       // Check if product is helpdesk
       if (path.includes('/wip/helpdesk')){
        newScript(scriptBase + '/src/js/automate'+minBase+'.js','body', 1);
    }

           // Check if product is helpdesk
           if (path.includes('/wip/shopify')){
            newScript(scriptBase + '/src/js/automate'+minBase+'.js','body', 1);
        }


    // Check if product is convert
    if (path.includes('/products/convert') || path.includes('/lp/convert')){
      newScript(scriptBase + '/src/js/tool-roi-convert'+minBase+'.js','head', 1);
      newScript(scriptBase + '/src/js/convert'+minBase+'.js','head', 1);
    }

    // page is /ecommerce/
    if (path.includes('/ecommerce/')){
        newScript(scriptBase + '/src/js/ecommerce'+minBase+'.js','head', 1);
    }

    // page is theme-detector
    if(path.includes('/shopify-theme-detector')){
        newScript(scriptBase + '/src/js/tools/theme-detector'+minBase+'.js','head', 1);
    }

    // page is sku-generator
    if(path.includes('/sku-generator')){
        newScript(scriptBase + '/src/js/tools/sku-generator'+minBase+'.js','head', 1);
    }

    // page is salary calculator
      if(path.includes('/salary-calculator')){
          newScript(scriptBase + '/src/js/tools/support-agent-salary'+minBase+'.js','head', 1);
    }

    // page is return policy template generator
    if(path.includes('/return-policy-template-generator')){
          newScript(scriptBase + '/src/js/tools/return-policy'+minBase+'.js','head', 1);
    }
  // page is cx audit
  if(path.includes('/cx-audit')){
    newScript(scriptBase + '/src/js/cx-audit'+minBase+'.js','head', 1);
  }

  // page is strictly gorgias.com/enterprise
  if (path === '/enterprise') {
    newScript(scriptBase + '/src/js/enterprise' + minBase + '.js', 'head', 1);
  }

    // page is blog
    if (path.includes('/blog') || path.includes("/wip/blog")){
      newScript(scriptBase + '/src/js/blog-search'+minBase+'.js','body', 1);
      newScript(scriptBase + '/src/js/modal'+minBase+'.js','body', 1);
    }

    // page is ai-vs-human
    if (path.includes('/ai-agent-vs-human')){
      newScript(scriptBase + '/src/js/campaigns/ai-vs-human'+minBase+'.js','body', 1);
    }

    // page is ebook
    if (path.includes('/ebook/')){
      newScript(scriptBase + '/src/js/ebook'+minBase+'.js','body', 1);
    }

    // main demo page only (gorgias.com/demo)
    if (path === '/demo'){
      newScript(scriptBase + '/src/js/demo/demo-worker'+minBase+'.js','body', 1);
    }

    // demo ads pages (gorgias.com/demo-ads/*)
    if (path.includes('/demo-ads/')){
      newScript(scriptBase + '/src/js/demo/demo-ads-worker'+minBase+'.js','body', 1);
    }

    // page is nav update
    if (path.includes('/wip/nav-update')){
      newScript(scriptBase + '/src/js/navbar'+minBase+'.js','body', 1);
    }

    // pricing page
    if (path.includes('/pricing')){
      newScript(scriptBase + '/src/js/pricing/pricing'+minBase+'.js','body', 1);
    }

    // bfcm 2025 ABM pages
    if (path.includes('/bfcm-2025/')){
      newScript(scriptBase + '/src/js/campaigns/zendesk-takedown'+minBase+'.js','body', 1);
    }

    // Shopping Assistant ROI calculator page
    if (path.includes('/shopping-assistant-roi-calculator')){
      newScript(scriptBase + '/src/js/tools/shopping-assistant-roi'+minBase+'.js','head', 1);
}

    // AI Agent pages

    if (path.startsWith('/ai-agent/shopping-assistant') || path.startsWith('/ai-agent/support-skills')){
      newScript(scriptBase + '/src/js//ai-agent'+minBase+'.js','body', 1);
    }

    // AI Agent parent page
    if (path.startsWith('/ai-agent')){
      newScript(scriptBase + '/src/js//stacked'+minBase+'.js','body', 1);
    }

    // Page is Customers
    if (path === '/customers'){
      newScript(scriptBase + '/src/js/customer-stories'+minBase+'.js','body', 1);
    }

    // Page is merchant report
    if (path.includes('/merchant-ticket-report')){
      newScript(scriptBase + '/src/js/tools/merchant-report'+minBase+'.js','body', 1);
    }


    // Page is /affiliate-program
    if (path.includes('/affiliate-program')){
      newScript(scriptBase + '/src/js/tools/affiliate-calculator'+minBase+'.js','body', 1);
    }
  
      // Trends report pages
    if (path.includes('trends-report')){
      newScript(scriptBase + '/src/js/animation/chart-grow'+minBase+'.js','body', 1);
    }

    // Use cases page
    if (path.includes('/use-cases')){
      newScript(scriptBase + '/src/js/use-cases'+minBase+'.js','body', 1);
    }

    // Product announcement pages
    if (path.includes('/product-announcement/')){
      newScript(scriptBase + '/src/js/functionality/feature-number'+minBase+'.js','body', 1);
    }

    // Research template
    if (path.includes('/research/')){
      newScript(scriptBase + '/src/js/functionality/toc-list'+minBase+'.js','head', 1);
      newScript(scriptBase + '/src/js/functionality/share'+minBase+'.js','body', 1);
      newScript(scriptBase + '/src/js/functionality/slider-navigation'+minBase+'.js','body', 1);
    }

    // Ecom lab page slider-navigation
    if (path.includes('/ecom-lab')){
      newScript(scriptBase + '/src/js/functionality/slider-navigation'+minBase+'.js','body', 1);
    }

    // Ecom lab teaser countdown
    if (path.includes('/ecom-lab-teaser')){
      newScript(scriptBase + '/src/js/functionality/count-down'+minBase+'.js','body', 1);
    } 

    // ABM landing page
    if (path.includes('/abm-enterprise/')){
      newScript(scriptBase + '/src/js/abm'+minBase+'.js','body', 1);
    }
})


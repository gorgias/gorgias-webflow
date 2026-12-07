// When you leave a gorgias.com page for another, stamp the path you left
// (`ref`) and where the link sat (`ref-position`) onto the href, so the
// page you land on has that path in the query string.

// Function to add URL parameters
function addUrlParameter(url, param, value) {
    // baseURI keeps the current path, so "#plans" stays on this page.
    // location.origin would resolve that hash onto the homepage.
    let urlObj = new URL(url, document.baseURI);
    if (!urlObj.searchParams.has(param)) {
        urlObj.searchParams.append(param, value);
    }
    return urlObj.toString();
}

// Downloads and other files are not pages you land on.
let FILE_EXTENSION = /\.(pdf|zip|png|jpe?g|svg|csv|gif|webp|avif|ico|mp4|webm|mov|mp3|wav|docx?|xlsx?|pptx?|txt|gz|rar|7z|tgz|tar|json|xml|woff2?|ttf|eot)$/i;

// True when this href navigates to another page on gorgias.com / www.gorgias.com.
function isInternalPageLink(href) {
    if (!href) return false;
    let trimmed = href.trim();
    if (!trimmed || trimmed === '#') return false;

    let url;
    try {
        url = new URL(trimmed, document.baseURI);
    } catch (e) {
        return false;
    }

    if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;

    let host = url.hostname.toLowerCase();
    if (host !== 'gorgias.com' && host !== 'www.gorgias.com') return false;

    // Same page, only the hash changes: you never land on another page.
    if (
        url.hash &&
        url.pathname === window.location.pathname &&
        url.search === window.location.search
    ) {
        return false;
    }

    if (url.pathname.indexOf('/signup/account') !== -1) return false;
    if (url.pathname.indexOf('/signup-2/account') !== -1) return false;

    let path = url.pathname.replace(/\/+$/, '');
    if (FILE_EXTENSION.test(path)) return false;

    return true;
}

// Function to update href with ref and ref-position parameters
function updateHrefWithParams(element) {
    if (!element || !element.tagName || element.tagName.toUpperCase() !== 'A') return;

    let href = (element.getAttribute('href') || '').trim();
    if (!isInternalPageLink(href)) return;

    let ctaAttr = element.getAttribute('cta') || '';
    let path = window.location.pathname;
    let refValue = '';

    // Set ref value based on the path and override ref value for home page
    if (path === '/') {
        refValue = 'home';
    } else {
        refValue = path.slice(1).replace(/\//g, '-');
    }
    // Add get-started to ref value if the cta clicked is a Get Started button
    if (ctaAttr.includes('get-started')) {
        refValue = refValue + '-get-started';
    }

    // Add ref value to the href. An existing ref is left as-is.
    let updatedHref = addUrlParameter(href, 'ref', refValue);

    // Set the ref-position value based on the position of the link on the page.
    // footer-cta is checked before the site footer so it still wins.
    // The published footer is <footer id="footer" class="footer">. Its links
    // live in the AiAgentFooter shadow root, on an inner <footer>.
    let refPositionValue = '';
    if (element.closest('[class*="hero"]')) {
        refPositionValue = 'hero';
    } else if (element.closest('[class*="footer-cta"]')) {
        refPositionValue = 'footer-cta';
    } else if (element.closest('[class*="reassurance"]')) {
        refPositionValue = 'reassurance';
    } else if (element.closest('[class*="ctas-bar-container"]')) {
        refPositionValue = 'sticky-cta-bar';
    } else if (element.closest('[class*="main-nav"]')) {
        refPositionValue = 'menu';
    } else if (element.closest('footer, #footer, .footer')) {
        refPositionValue = 'footer';
    } else {
        refPositionValue = 'other';
    }

    updatedHref = addUrlParameter(updatedHref, 'ref-position', refPositionValue);
    element.href = updatedHref;
}

// Tag every <a> under root, including open shadow roots (the site footer).
function tagRoot(root) {
    if (!root || !root.querySelectorAll) return;
    if (root.nodeType === 1 && root.tagName && root.tagName.toUpperCase() === 'A') {
        updateHrefWithParams(root);
    }
    root.querySelectorAll('a').forEach(updateHrefWithParams);
    if (root.shadowRoot) {
        tagRoot(root.shadowRoot);
        observeRoot(root.shadowRoot);
    }
    root.querySelectorAll('*').forEach(function (el) {
        if (el.shadowRoot) {
            tagRoot(el.shadowRoot);
            observeRoot(el.shadowRoot);
        }
    });
}

// MutationObserver writes the path onto links as soon as they exist, including
// ones CMS lists, Finsweet, and nav dropdowns insert after load, and ones
// inside an open shadow root. The click listener covers a link that was
// missed: it stamps the href before the browser follows it, so the page you
// land on still has the path.
let observedRoots = new WeakSet();
let observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (node) {
            if (!node || node.nodeType !== 1) return;
            tagRoot(node);
        });
    });
});

function observeRoot(root) {
    if (!root || observedRoots.has(root)) return;
    observedRoots.add(root);
    observer.observe(root, { childList: true, subtree: true });
}

function tagLinkFromEvent(event) {
    let path = event.composedPath ? event.composedPath() : [];
    for (let i = 0; i < path.length; i++) {
        let node = path[i];
        if (node && node.tagName && node.tagName.toUpperCase() === 'A') {
            updateHrefWithParams(node);
            return;
        }
    }
}

let started = false;
function startCtaUrlParameters() {
    if (started) return;
    started = true;
    tagRoot(document);
    observeRoot(document);
    document.addEventListener('click', tagLinkFromEvent, true);
    document.addEventListener('auxclick', tagLinkFromEvent, true);
}

if (document.readyState === 'loading') {
    // End-of-body scripts run while readyState is still "loading", but the
    // links above them are already in the document.
    if (document.body) startCtaUrlParameters();
    document.addEventListener('DOMContentLoaded', startCtaUrlParameters);
} else {
    startCtaUrlParameters();
}

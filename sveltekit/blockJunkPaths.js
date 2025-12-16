const DEFAULT_BLOCKED_PATHS = [
    // Environment and config files
    ".env",
    ".git",
    ".config",
    ".aws",
    ".ssh",
    "config.php",
    "configuration.php",

    // WordPress
    ".php",
    "wp-admin",
    "wp-login",
    "wp-content",
    "wp-includes",
    "xmlrpc.php",
    "wp-config",

    // Database tools
    "phpmyadmin",
    "pma",
    "adminer",
    "mysql",
    "database",

    // Admin panels
    "cpanel",
    "plesk",
    "webmail",

    // Common CMS
    "joomla",
    "drupal",
    "magento",

    // Backup files
    ".backup",
    ".bak",
    ".old",
    ".sql",
    ".dump",

    // Server files
    "phpinfo",
    "cgi-bin",
    ".asp",
    ".aspx",

    // Upload/file managers
    "filemanager",
    "tinymce",
    "elfinder",

    // API docs/testing
    "swagger",
    "api-docs",
    ".well-known/security.txt",
];

export function blockJunkPaths(event, options = {}) {
    const blockedPaths = options.blocked || DEFAULT_BLOCKED_PATHS;
    const pathname = event.url.pathname.toLowerCase();

    if (blockedPaths.some((pattern) => pathname.includes(pattern))) {
        return new Response(null, { status: 404 });
    }

    return null;
}

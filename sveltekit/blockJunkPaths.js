const DEFAULT_BLOCKED_PATHS = [
    ".env",
    ".git",
    ".config",
    ".php",
    "wp-admin",
    "wp-login",
    "xmlrpc.php",
];

export function blockJunkPaths(event, options = {}) {
    const blockedPaths = options.blocked || DEFAULT_BLOCKED_PATHS;
    const pathname = event.url.pathname.toLowerCase();

    if (blockedPaths.some((pattern) => pathname.includes(pattern))) {
        return new Response(null, { status: 404 });
    }

    return null;
}

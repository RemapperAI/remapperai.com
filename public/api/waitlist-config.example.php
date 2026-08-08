<?php

// Copy to waitlist-config.php on the server and set your addresses.
// From must use a mailbox on your domain (create it in cPanel → Email Accounts).

return [
    'notify_to' => 'you@remapperai.com',
    'from' => 'RemapperAI Waitlist <hello@remapperai.com>',
    'log_file' => __DIR__ . '/waitlist-signups.log',
];

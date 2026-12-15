# Supabase email templates

Paste these into Supabase › Authentication › Emails › Templates. They are not used by the website directly — this folder is the record of what is set in Supabase.

| Template in Supabase | Subject | Body file |
|---|---|---|
| Confirm signup | Confirm your MiniMakers family account | `confirm-signup.html` |
| Reset password | Reset your MiniMakers password | `reset-password.html` |

`{{ .ConfirmationURL }}` is filled in by Supabase. Keep it exactly as written.

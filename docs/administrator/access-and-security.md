---
title: Access reviews and sign-in lockouts
description: Decide guardian access for students without a current placement, clear sign-in lockouts and choose who can reset guardian passwords.
---

# Access reviews and sign-in lockouts

<p class="erp-draft" data-search-exclude><strong>Draft.</strong> Verify against the deployed build before sharing.</p>

## Guardian access reviews

When a Student no longer has a current enrollment — for example after their Academic Year ends — Everclass ERP stops showing that child's information to guardians until an administrator decides. Nothing is decided automatically.

The guardian sees **Access under review** for that child in the portal.

1. Go to *Access and security > Access reviews*.
2. Under **Pending reviews**, each row shows a student, a guardian and the student's last placement.
3. For each row, choose the decision — for example **Retain access** — and select **Record**.

**Recent decisions** lists what was decided, by whom and when.

A similar review opens automatically when you [deactivate a student](admissions-and-students.md#deactivate-or-reactivate-a-student) whose guardians have portal access.

## Sign-in lockouts

To protect accounts, Everclass ERP refuses a username after repeated failed sign-ins: **5 from one network source, or 20 from any source, within 15 minutes**.

Lockouts expire on their own. To restore access sooner:

1. Go to *Access and security > Sign-in lockouts*.
2. Find the username and select **Clear**.
3. Select **Clear lockout** to confirm.

Clearing a lockout is recorded. Before clearing, confirm the request genuinely comes from the account holder.

## Password reset staff

*Access and security > Password reset staff* shows who can reset a guardian's portal password.

- **Staff who can reset** lists the named staff. Only a **superuser** can change this list.
- **Can also reset** lists superusers, and any person or group given the permission outside this page. Check both lists: an empty staff list does not mean that only superusers can reset passwords. Access given outside this page is removed in the Django admin.
- To add a person, choose them under **Add staff** and select **Add**. They must be an active school administrator without a guardian login of their own.
- To remove a person, choose a reason and select **Remove**.

**Recent changes** lists who was added or removed, and when. Teacher password resets do not use this list; see [Teacher accounts and assignments](teacher-assignments.md#manage-a-teacher-account).

## Sign-in help requests

!!! warning "Not in use yet"
    This office page exists, but parents have no way to send a request yet, so the list stays empty. Guardians who cannot sign in should contact the school office.

## Security events and history

Everclass ERP records important security and operational events, such as password resets, account changes, document issues and lockout clearances. Teacher pages show their recent security events; guardian pages show their account and access history.

## Good practice

- Give each person their own login. Never share accounts.
- Hand temporary passwords over in person. Never send them by message.
- Deactivate logins for staff who leave the school.
- Review **Access reviews** at the start of each Academic Year.

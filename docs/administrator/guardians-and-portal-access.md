---
title: Guardians and portal access
description: Create guardian records, link them to students, create Guardian Portal accounts with identity verification, grant or revoke access per child, and reset passwords.
---

# Guardians and portal access

<p class="erp-draft" data-search-exclude><strong>Draft.</strong> Verify against the deployed build before sharing.</p>

Guardian Portal access needs **three separate things**. Missing any one of them means the guardian sees nothing about that child:

1. A **Guardian record** with contact details.
2. A **relationship** between the Guardian and the Student (for example *Mother*).
3. A **portal account** for the Guardian, and an explicit **access grant** for each child.

Recording a Guardian, or a relationship, never grants access by itself.

## Create a Guardian record

1. Go to *Admissions > Guardians* and select **Create Guardian**.
2. Enter the Guardian's name and contact details.
3. Select **Save guardian**.

If Everclass ERP finds a possible duplicate, nothing is saved yet. Check the matches. Select **Use this Guardian** to use an existing record, correct the details and select **Check again**, or select **Save as new anyway**.

To change contact details later, open the Guardian and select **Edit contact details**.

## Link a Guardian to a Student

1. Open the Student and select **Associate guardian**.
2. Find the Guardian and choose the relationship.
3. Save.

To correct the relationship type, select **Change relationship** next to the Guardian on the Student page.

### End a relationship

If a Guardian should no longer be linked to a Student, select **End** next to the Guardian on the Student page and record the reason. Ending a relationship also revokes that Guardian's portal access to the Student. The relationship is kept under **Ended relationships** for history.

## Create a Guardian Portal account

!!! warning "Verify identity first"
    You must verify the person's identity before creating or linking an account. Everclass ERP records your confirmation; it does not verify identity itself.

1. Open the Guardian and, under **Guardian Portal account**, select **Create portal account**.
2. Choose how identity was verified:
    - **In person, with identity documents**,
    - **Against existing school records**, or
    - **Other (described in the note)**.
3. Add a brief **Verification note**, such as which document was seen and by whom. Do not enter document numbers.
4. Enter a username for the Guardian.
5. Select **Create account**.
6. The next page shows a **temporary password once**. Select **Print slip** and hand the slip to the Guardian in person. Do not send it by message. Select **Done**.

The Guardian must change the temporary password at first sign-in. Creating an account does **not** grant access to any child.

### Link an existing login instead

If the person already has a login (for example a teacher who is also a parent), select **Link an existing login**, record the identity verification, and enter the exact existing username. The existing password does not change.

## Grant access to a child

1. Open the Guardian. Under **Student access**, find the Student.
2. Select **Grant access**.
3. Read what the Guardian will be able to see:
    - name, admission number, class, section, roll number and enrolment status;
    - submitted attendance, by month and Academic Year, with a summary;
    - report cards the school has published, and their PDFs;
    - school notices addressed to the child's class or to everyone.
4. Select **Grant portal access**.

Repeat for each child the Guardian should see. One Guardian account can be linked to several children.

## Revoke access

- To stop access to **one child**, select **Revoke** next to that Student under **Student access**, enter the reason and confirm.
- To disconnect the **login** from the Guardian record, select **Revoke account link**.

Every grant, revocation and account change is listed under **Account and access history**.

## Reset a password or change a username

Only the people listed on [Password reset staff](access-and-security.md#password-reset-staff), including under **Can also reset**, can reset a guardian's password.

1. Open the Guardian and select **Reset password**.
2. Read **Before you reset**. The guardian should be with you in person, with an identity document. Never read a password over the phone.
3. Choose how you checked the person's identity: **In person, with identity documents** or **Other**, with a short note.
4. Tick **I checked this person's identity myself** and select **Reset password**.
5. Select **Print slip** and hand the slip to the guardian yourself.

The guardian is signed out everywhere and must choose a new password at the next sign-in.

!!! warning "Phone number changed recently"
    If the guardian's phone number changed in the last 30 days, or that history is not available yet, Everclass ERP shows a warning and accepts only an in-person check with documents.

To give the login a new username, open the Guardian and select **Change username**.

### When a temporary password stops working

An installation can be set so that temporary passwords expire: 14 days after a new account is created, 72 hours after a reset, and one hour after the first sign-in with it. When this is switched on, the slip page shows the date and time. If the password has expired, reset it again.

## Find guardians who have not signed in

1. Go to *Admissions > Guardians* and select **Guardians who have not signed in**.
2. Choose **Never signed in** or **Temporary password still active**.
3. If you need to, choose a **Class** or **Section** and select **Filter**.

Open a guardian to follow up. Password reset staff also see a **Reset password** link on each row.

## When access is reviewed automatically

If a Student is deactivated, or no longer has a current placement (for example after the Academic Year ends), guardians stop seeing that child's information until an administrator decides. See [Access reviews and sign-in lockouts](access-and-security.md).

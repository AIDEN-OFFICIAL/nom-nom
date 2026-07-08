# Nom Nom - Jira Import Instructions

Follow these instructions to import the master backlog into your Jira Cloud instance.

## Prerequisites
1. Ensure you have created a **Company-managed software project** (Scrum template) in Jira Cloud.
2. Under project settings, ensure you have these issue types enabled:
   - **Epic**
   - **Story**
   - **Sub-task**

## Import Steps
1. Navigate to your Jira Cloud homepage.
2. Click on the **Settings (Gear Icon)** in the top right corner.
3. Select **System** > **External System Import**.
4. Choose **CSV** as the import source.
5. Upload the generated CSV file located at: `jira/nom-nom-master-backlog.csv`.
6. Set the **Import Settings**:
   - Check "Use defined constant values" if needed, but it is recommended to leave it unchecked.
   - Choose the target project (e.g., `Nom Nom (NOM)`).
7. Map the CSV fields to Jira Fields exactly as follows:
   - `Issue ID` ➔ `Issue Id` (or `Unique ID` / `Import Id`)
   - `Parent ID` ➔ `Parent Id` (This links Stories to Epics, and Sub-tasks to Stories)
   - `Issue Type` ➔ `Issue Type`
   - `Summary` ➔ `Summary`
   - `Description` ➔ `Description`
   - `Priority` ➔ `Priority`
   - `Labels` ➔ `Labels`
   - `Sprint` ➔ `Sprint` (You may map this to a custom text field or map it directly to Sprint if Jira allows. Often it's easiest to create the Sprints manually in your Backlog view and drag the items in based on the CSV metadata).
   - `Story Points` ➔ `Story Points`
   - `Epic Name` ➔ `Epic Name` (Required for Epic creation)
8. Click **Begin Import**.

*Note: Jira Cloud will process the file, creating all 15 Epics first, then attaching the Stories to the Epics, and finally creating and linking the Sub-tasks under the Stories. Do not abort the process.*
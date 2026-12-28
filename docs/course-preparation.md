# Course preparation and publishing

## Prepare materials on your PC

Place the course-rep files in `work/course-ingestion/inbox` inside the repository. Subfolders are allowed. Include the tutorial questions and lecture notes. Keep the original files there.

From the repository folder, run

```powershell
node scripts/prepare-course-materials.mjs
```

Each run creates a new folder under `work/course-ingestion/runs`. It contains a report and one folder per identified course, with copies of the sources, a manifest, extracted text when available, and an answer prompt. Files with no clear code or multiple codes are listed for review. Rename or place them in a folder named with the course code and run again. Originals are never moved.

The tool reads text, Word DOCX and text-based PDF files. Install the repository dependencies with `npm install` first. Scanned PDFs and other unsupported formats need to be attached to the chatbot from the course's sources folder. Check the manifest and report for files needing attachment. The tool does not generate answers or send files to a chatbot.

Optionally create `work/course-ingestion/course-list.json` to supply verified metadata. Use one entry per code and list all departments sharing that course. For example

```json
[
  {
    "code": "IRM 114",
    "title": "Principles of Management",
    "level": 200,
    "semester": 1,
    "departments": ["Library and Information Science"]
  }
]
```

The example is illustrative. Use the actual incoming term's details. Existing course inventory is not proof of the new timetable. If metadata is missing, confirm it before uploading.

## Generate and import

Give the chatbot the course's answer prompt and source text, plus any sources flagged for attachment. Review the tutorial question count, numbering, marks and source flags. Save the returned course object as a JSON file. If a response ends early, retain the original question numbers and combine the question arrays into one course object, or import the partial batches with identical course metadata. A quiz array is optional and is stored on Question 1 when supplied.

In the admin dashboard, open Course Import. Create or select the matching semester, load the JSON files, review the preview and resolve errors. Review any warnings before publishing. Existing questions at the same index are updated in place. Other questions and existing quiz data are retained unless a new quiz is supplied. The batch applies to each listed department.

Publishing to a draft semester does not switch the student course lists. When all courses are ready, choose Activate selected semester and confirm. Previous course records remain available to students who purchased them. Existing purchases and saved-question references retain their course IDs.

## Returning students

In the Departments tab, enter the date the new 100L intake began. Preview the candidates, review the list, select the students to move and confirm. The date uses the browser's local midnight and profile creation time. Profiles without a creation date are excluded. Students can be reviewed individually. No promotion runs automatically.

## Database rollout

The semester migration must be applied before deploying this version of the frontend. It assigns existing courses to the currently active semester and retains their IDs. It requires exactly one active semester and fails if existing course codes and departments collide after normalization. Review the migration and current database setup before applying it. No live migration or semester switch is performed by the preparation tool.

The local work folder can contain private student exports. It is excluded from Git. Keep backups private and do not upload them to chatbots.

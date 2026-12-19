# OOP2 C# — Complete Slide Coverage & Source Audit Report

**Course:** Object Oriented Programming 2 (C#) — Dept. of Computer Science, Faculty of Science and Technology (AIUB)  
**Lecturer:** Saikat Baul  
**Semester:** Fall 2025-26  
**Source Decks Analyzed:** 4 PowerPoint presentations (103 slides total)

---

## 1. Executive Summary of Source Audit

| # | File Name | Lecture / Week | Slides | Mapped Lessons | Practice Coverage |
|---|---|---|---:|---|---|
| 1 | `OOP2-Lecture-Week-06.pptx` | Lecture 06 / Week 06 (Abstraction, Nullable, `var`, `dynamic`) | 29 | `w06-abstraction`, `w06-nullable-basics`, `w06-nullable-operators`, `w06-var-keyword`, `w06-dynamic-and-comparison` | 12 MCQs, 4 Code Writing, 5 Output Tracing, 4 Error Tracing |
| 2 | `OOP2-Lecture-Week-10 & 11.pptx` | Lecture 09-10 / Week 10-11 (Windows Form) | 27 | `w10-winforms-basics`, `w10-events`, `w10-basic-controls`, `w10-advanced-controls`, `w10-user-events-controls-multiforms` | 11 MCQs, 3 Code Writing, 3 Output Tracing, 3 Error Tracing |
| 3 | `OOP2-Lecture-Week-12.pptx` | Lecture 11 / Week 12 (Database Concept — ADO.NET & CRUD) | 19 | `w12-adonet-architecture`, `w12-adonet-classes`, `w12-adonet-crud` | 9 MCQs, 3 Code Writing, 2 Output Tracing, 3 Error Tracing |
| 4 | `OOP2-Lecture-Week-13.pptx` | Lecture 12 / Week 13 (Layered Architecture & Project) | 28 | `w13-layered-tiers-vs-layers`, `w13-four-layers-and-pros-cons`, `w13-vs-setup-and-project` | 8 MCQs, 2 Code Writing, 2 Output Tracing, 2 Error Tracing |
| **Total** | **4 Decks** | **Weeks 06, 10–11, 12, 13** | **103** | **16 Complete Bilingual Lessons** | **40 MCQs · 12 Code Writing · 12 Output Tracing · 12 Error Tracing** |

---

## 2. Inaccessible Links, Embedded OLE Objects & Missing Slide Details

Per strict source-accuracy rules, every gap, inaccessible external link, embedded media object, or slide-only heading is explicitly reported here and labeled as **Supplementary Knowledge** inside the platform where expanded:

1. **`OOP2-Lecture-Week-06.pptx` — Slide 2 ("Topics: 2. Abstract Method")**
   - *Finding:* Slide 2 lists "2. Abstract Method" in the Topics outline, and Slides 3–4 define Abstraction and Abstract Class, but no subsequent slide defines or shows code for an `abstract` method.
   - *Handling:* Lesson `w06-abstraction` preserves the exact slide definitions for Abstraction and Abstract Class and adds a clearly labeled **[Supplementary Knowledge]** section teaching `abstract` method syntax, `override` rules, and a verified C# example.
2. **`OOP2-Lecture-Week-06.pptx` — Slide 29 (Reference Links)**
   - *Links listed on slide:* MSDN Library and the legacy Microsoft C# Language Specification `.doc` download link (which contains a typo `Specixfication.doc` in the original slide). Not fetched during offline study.
3. **`OOP2-Lecture-Week-10 & 11.pptx` — Slide 20 & Slide 22 ("Click on the picture for visual example")**
   - *Finding:* Both slides contain embedded binary OLE objects (`ppt/embeddings/oleObject1.bin` and `ppt/embeddings/oleObject2.bin`) that cannot play directly in static browsers or macOS Keynote, but both nested PowerPoint decks were extracted and decoded directly from the `.bin` payloads:
     - **Slide 20 (`oleObject1.bin` — 92-slide Visual Studio walkthrough):** Builds a WinForms "Registration & Login" app (`Form1.cs`) demonstrating `MenuStrip` (`Menu`, `View`, `Tools`), `Panel` switching (Registration vs. Login), `TextBox` (`Name`, `Password` masked with `****`), `RadioButton` (`Male`/`Female`), `ComboBox` (`Register As`: `Admin`/`User`), `DateTimePicker`, `PictureBox` + `Browse..` (`OpenFileDialog`), `Address`, `Register`/`Login` buttons, and `LinkLabel` (`www.google.com`).
     - **Slide 22 (`oleObject2.bin` — 12-slide Visual Studio walkthrough):** Adds a reusable `UserControl1.cs` to the same project, places a `ComboBox` (`Admin`/`User`) and `CheckBox` on its designer surface, builds the project so `UserControl1` appears in the Toolbox, and drags & drops it onto `Form1`.
   - *Handling:* Both decoded Visual Studio walkthroughs are documented in Lesson `w10-user-events-controls-multiforms` alongside verbatim Multiple Forms code from Slide 23 and a clearly labeled **[Supplementary Knowledge]** custom `delegate` + `event` C# example.
4. **`OOP2-Lecture-Week-10 & 11.pptx` — Slide 27 (Reference Links)**
   - *Links listed on slide:* Microsoft Visual Studio WinForms docs (`vs-2019`), Guru99, Wikipedia Windows Forms article, GeeksforGeeks, and C# Net Informations.
5. **`OOP2-Lecture-Week-12.pptx` — Slide 6 & Slide 19 (Reference Links)**
   - *Links listed on slide:* Slide 6 references TutorialsPoint's ASP.NET ADO.NET guide; Slide 19 lists 10 external articles (CodeProject, Guru99, Udemy, CodeSamplez, Microsoft Docs, C# Corner, TutorialsPoint).
6. **`OOP2-Lecture-Week-12.pptx` — Slides 14–16 (`this.Da` DataAccess Helper)**
   - *Finding:* Slides 14–16 call `this.Da.ExecuteQuery(sql)` and `this.Da.ExecuteUpdateQuery(query)` without showing the `DataAccess` class source code.
   - *Handling:* Lesson `w12-adonet-crud` preserves the exact slide snippets for exam fidelity and includes a clearly labeled **[Supplementary Knowledge]** note explaining how the `DataAccess` wrapper uses `SqlConnection`, `SqlCommand`, `SqlDataAdapter`, and `ExecuteNonQuery()` under the hood, plus a security note on parameterized queries (`SqlParameter`) against SQL injection.
7. **`OOP2-Lecture-Week-13.pptx` — Slide 16 (Disadvantages Bullet 5)**
   - *Finding:* Slide 16 ("Disadvantages") lists "Loose coupling allow connected modules to change independently of one another" (which is conceptually an advantage also listed on Slide 15).
   - *Handling:* Noted accurately in Lesson `w13-four-layers-and-pros-cons` so students recognize both the slide's exact wording and the conceptual distinction.
8. **`OOP2-Lecture-Week-13.pptx` — Slide 28 (Reference Links)**
   - *Links listed on slide:* C# Corner multilayered architecture article, Medium N-tier layer article, Danderson layered architecture article, and GitHub C# layered-architecture topic.

---

## 3. Complete Slide-by-Slide Topic Inventory & Platform Mapping

### Deck 1: `OOP2-Lecture-Week-06.pptx` (Abstraction, Nullable, `var`, `dynamic`)

| Slides | Original Slide Title / Content | Lesson ID | Practice IDs |
|---|---|---|---|
| 1–4 | Title, Topics (`Abstract Types`, `Abstract Method`, `Nullable Type`), Abstraction definition, What is an Abstract Class? | `w06-abstraction` | MCQ: `mcq-01`..`mcq-03` · Code: `cw-01` · Output: `ot-01` · Error: `et-01` |
| 5–9 | Nullable Type (`int i = null` compile error, C# 2.0, `Nullable<T>`, int range `-2147483648` to `2147483647` + `null`, `HasValue`, `Value` throwing `InvalidOperationException`, `GetValueOrDefault()`) | `w06-nullable-basics` | MCQ: `mcq-04`..`mcq-06` · Code: `cw-02` · Output: `ot-02`, `ot-03` · Error: `et-02` |
| 10–12 | Shorthand Syntax (`int?`, `double?`), `??` Null-Coalescing Operator, Characteristics of Nullable Types (value types only, `==`/`!=` vs `Nullable` static class, no nested `Nullable<Nullable<int>>`) | `w06-nullable-operators` | MCQ: `mcq-07`..`mcq-08` · Code: `cw-03` · Output: `ot-04` · Error: `et-03` |
| 13–16 | What does `"var"` mean in C#? (method scope, strongly typed, compiler infers type, anonymous types, N.B. cannot use for field/property/parameter/return type, must initialize in same statement, cannot initialize to `null`/method group/anonymous function) | `w06-var-keyword` | MCQ: `mcq-09`..`mcq-10` · Code: `cw-04` · Output: `ot-05` · Error: `et-04` |
| 17–26 | Dynamic Type (statically vs dynamically typed, C# 4.0 / .NET 4.5, compiled to `object`, runtime resolution, changes type at runtime, methods/properties exposed at runtime, 3-slide `var` vs `dynamic` comparison table, COM APIs / Office Automation / IronPython / HTML DOM, CLR Ruby/Python support) | `w06-dynamic-and-comparison` | MCQ: `mcq-11`..`mcq-12` · Code: `cw-04` · Output: `ot-05` · Error: `et-04` |
| 27–29 | Thank You, Books (Herbert Schildt, Andrew Stellman, Nakov), References | Revision Center | — |

---

### Deck 2: `OOP2-Lecture-Week-10 & 11.pptx` (Windows Form)

| Slides | Original Slide Title / Content | Lesson ID | Practice IDs |
|---|---|---|---|
| 1–9 | Title (CSC 3115 / OOP2), Lecture Outline, Windows Forms Application definition (WinForms, .NET/Mono GUI library, desktop not web, rich client), Visual Studio creation steps (New -> Project -> Windows -> Windows Forms Application -> DemoApplication), Form Designer, Solution Explorer (`Form1.cs`, `Program.cs`), Toolbox & Properties panel | `w10-winforms-basics` | MCQ: `mcq-13`..`mcq-15` · Code: `cw-05` · Output: `ot-06` · Error: `et-05` |
| 10–11 | Events definition (user actions, system notifications, interrupts, IPC), `textBox1_TextChanged(object sender, EventArgs e)` setting `this.Text = textBox1.Text`, `Leave` event in Properties, `button1_Click` calling `MessageBox.Show(textBox1.Text)` | `w10-events` | MCQ: `mcq-16`..`mcq-17` · Code: `cw-05` · Output: `ot-06` · Error: `et-05` |
| 11–13 | Control Details Part 1: `TextBox` (single line, passwords), `Button` (clicks), `Label` (display only, no input/mouse/keyboard events), `CheckBox` (single or multiple selection), `RadioButton` (one option in Panel/GroupBox), `ComboBox` (TextBox + ListBox dropdown, `Items.Add`, `SelectedItem`, `SelectedIndex = FindStringExact(...)`) | `w10-basic-controls` | MCQ: `mcq-18`..`mcq-19` · Code: `cw-06` · Output: `ot-07` · Error: `et-06` |
| 14–18 | Control Details Part 2: `DateTimePicker`, `PictureBox` (`ImageLocation = @"..."`), `RichTextBox` (colors, fonts, margins), `LinkLabel` (inherits `Label`, `using System.Diagnostics; Process.Start(...)`), `Panel` (container, `panel1.Visible = false`), `GroupBox` (categorize controls), `DataGridView` (`DataTable`, `DataSource`), `Timer` (`timer1_Tick`, `Enabled`, `Interval` in ms), `MenuStrip` (`m1ToolStripMenuItem1_Click`), `TabControl` (`tabPage1`, `tabPage2`) | `w10-advanced-controls` | MCQ: `mcq-20`..`mcq-21` · Code: `cw-06` · Output: `ot-07` · Error: `et-06` |
| 19–24 | User Defined Events (Publisher raises/notifies, Subscriber attends/handles), Slide 20 OLE demo (decoded: 92-slide VS Registration & Login multi-control app), User Controls Advantages (Code re-usability, Time saving, Less effort, Easy to find & fix bug, Save memory), Slide 22 OLE demo (decoded: 12-slide VS `UserControl1.cs` build & Toolbox reuse), Multiple Forms (`public MyNewForm(string title, string txt)` calling `InitializeComponent()`, `this.Text = title`, `label1.Text = txt`), Conclusion | `w10-user-events-controls-multiforms` | MCQ: `mcq-22`..`mcq-23` · Code: `cw-07` · Output: `ot-08` · Error: `et-07` |
| 25–27 | Thank You, Books, References | Revision Center | — |

---

### Deck 3: `OOP2-Lecture-Week-12.pptx` (Database Concept — ADO.NET & CRUD)

| Slides | Original Slide Title / Content | Lesson ID | Practice IDs |
|---|---|---|---|
| 1–5 | Title, Outline (ADO.NET, MS SQL Server, CRUD, Desktop Management System), Introduction to ADO.NET (ActiveX Data Objects, bridge between front-end controls and back-end DB, ASP.NET / Console / Windows apps), ADO.NET Basic Architecture diagram (`SqlClient`, `OracleClient`, `OleDb`, `Odbc`), Connected vs. Disconnected Architecture | `w12-adonet-architecture` | MCQ: `mcq-24`..`mcq-26` · Code: `cw-08` · Output: `ot-09` · Error: `et-08` |
| 6–11 | `DataSet` Class (subset of DB, disconnected, `DataTable` & `DataRelation`, properties: `Namespace`, `Prefix`, `Relations`, `Tables`; methods: `GetDataSetSchema`, `GetType`, `Copy`, `Clone`, `Equals`), Important Classes list, `Connection` Class (transactions & connection pooling), `Command` Class (`ExecuteReader`, `ExecuteNonQuery`, `ExecuteScalar`, `ExecuteXMLReader`), `DataReader` Class (with Command for `SELECT`), `DataAdapter` & `DataSet` Class | `w12-adonet-classes` | MCQ: `mcq-27`..`mcq-30` · Code: `cw-09` · Output: `ot-10` · Error: `et-09` |
| 12–16 | Full `SqlConnection`/`SqlCommand`/`SqlDataAdapter`/`DataSet`/`sda.Fill(ds)`/`sqlcon.Close()` Example, Search & CRUD, Binding GridView (`PopulateGridView`, `AutoGenerateColumns = false`, `DataSource = dt`), Insert & Update (`ExecuteUpdateQuery`), Delete (`delete from table where id = '...'`) | `w12-adonet-crud` | MCQ: `mcq-31`..`mcq-32` · Code: `cw-10` · Output: `ot-10` · Error: `et-10` |
| 17–19 | Thank You, Books, References | Revision Center | — |

---

### Deck 4: `OOP2-Lecture-Week-13.pptx` (Layered Architecture & Project)

| Slides | Original Slide Title / Content | Lesson ID | Practice IDs |
|---|---|---|---|
| 1–6, 17 | Title, Outline, Layered Architecture basics (maintainability, testability, code reuse, isolation), Tiers (physical boundaries: client/server) vs. Layers (logical separation of concerns), Common layers list, Monolithic Application (N=1, single unit of deployment, no logical/physical separation, Microsoft Access example) | `w13-layered-tiers-vs-layers` | MCQ: `mcq-33`..`mcq-35` · Code: `cw-11` · Output: `ot-11` · Error: `et-11` |
| 7–16 | Layered Diagrams (Presentation/Business/Data Tier & Layer, Common Utility Layer, Physical Boundary with WCF/Web API/3rd Party), Data Layer (DAL / Entity Layer), Business Layer (BAL / Domain Layer), Service Layer (Framework Layer — web services, 3rd party APIs, consistent send/receive/error handling), Application Layer (Presentation Layer — UI & host), Which Architecture to Use, Advantages & Disadvantages | `w13-four-layers-and-pros-cons` | MCQ: `mcq-36`..`mcq-38` · Code: `cw-11` · Output: `ot-11` · Error: `et-11` |
| 18–25 | Multi-Project Visual Studio Setup (`PresentationLayer`, `BusinessLogicLayer`, `DataAccessLayer`, `ServiceLayer`), Common Rules to Practice (DAL holds entities & DB comms; Service Layer holds properties/helper classes; Presentation has NO direct DB interaction; Reference chain: BLL -> Presentation, DAL -> BLL, Service -> all layers), Project Discussion & Project Proposal Form (Entities/Attributes, Roles, User Stories, Data Dictionary, Requirements) | `w13-vs-setup-and-project` | MCQ: `mcq-39`..`mcq-40` · Code: `cw-12` · Output: `ot-12` · Error: `et-12` |
| 26–28 | Thank You, Books, References | Revision Center | — |

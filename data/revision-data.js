/* ============================================================
   OOP2 C# — Last-Minute Revision Center Data (All 4 Decks)
   Summaries, Syntax, Rules, Common Mistakes, Confused Concepts & Flashcards
   ============================================================ */

window.REVISION_DATA = {
  lectureSummaries: [
    {
      week: 'Week 06',
      title: { en: 'Abstraction, Nullable Types, var & dynamic', bn: 'Abstraction, Nullable Types, var এবং dynamic' },
      slides: '29 slides',
      points: {
        en: [
          'Abstraction hides implementation details and shows only essential features.',
          'Abstract class cannot be instantiated; only sub-classed (inherited) to enforce hierarchies.',
          'Nullable<T> (C# 2.0) / T? lets value types hold null. HasValue -> bool; .Value on null -> InvalidOperationException; GetValueOrDefault() -> safe default (0).',
          '?? assigns nullable to non-nullable safely (int j = i ?? 0;). No nested Nullable<Nullable<int>>.',
          'var (C# 3.0): statically typed, local scope ONLY, must initialize in same statement, no null init, IntelliSense YES.',
          'dynamic (C# 4.0): compiled to object, resolves & switches type at runtime, init optional, runtime errors, IntelliSense NO, allowed in properties & return types.'
        ],
        bn: [
          'Abstraction ইমপ্লিমেন্টেশন লুকিয়ে শুধু মূল ফিচার দেখায়।',
          'Abstract class-এর সরাসরি অবজেক্ট বানানো যায় না; শুধু inherit করা যায়।',
          'Nullable<T> (C# 2.0) / T? দিয়ে value type-এ null রাখা যায়। HasValue -> bool; null-এ .Value -> InvalidOperationException; GetValueOrDefault() -> নিরাপদে 0 দেয়।',
          '?? অপারেটর নিরাপদে non-nullable-এ মান বসায়। নেস্টেড Nullable<Nullable<int>> অবৈধ।',
          'var (C# 3.0): স্ট্যাটিক টাইপ, শুধু লোকাল ভেরিয়েবল, সাথে সাথে মান দিতে হবে, null দেওয়া যাবে না, IntelliSense আছে।',
          'dynamic (C# 4.0): object-এ কম্পাইল হয়, রানটাইমে টাইপ ঠিক/বদলায়, init ঐচ্ছিক, রানটাইম এরর, IntelliSense নেই, প্রোপার্টি ও রিটার্ন টাইপে বৈধ।'
        ]
      }
    },
    {
      week: 'Week 10-11',
      title: { en: 'Windows Forms (WinForms), Controls, Events & Multiple Forms', bn: 'Windows Forms, কন্ট্রোল, ইভেন্ট ও মাল্টিপল ফর্ম' },
      slides: '27 slides',
      points: {
        en: [
          'WinForms is a .NET/Mono GUI class library for desktop rich client apps ONLY (not web apps).',
          'Form1.cs = Form component; Program.cs = Main program; Toolbox = controls; Properties = configuration.',
          'Events: (object sender, EventArgs e). TextChanged updates on typing; Click fires on button press; Leave fires when control loses focus.',
          'Controls: TextBox, Button, Label (no input/mouse/keyboard events), CheckBox (multi), RadioButton (single in Panel/GroupBox), ComboBox (Items.Add, SelectedItem, FindStringExact).',
          'Advanced: DateTimePicker, PictureBox (ImageLocation), RichTextBox, LinkLabel (inherits Label, System.Diagnostics.Process.Start), Panel (Visible), GroupBox, DataGridView (DataSource), Timer (Interval in ms, Tick), MenuStrip, TabControl.',
          'User Events = Publisher (raises/notifies) & Subscriber (handles). User Controls = reusable, time saving, less effort, easy bug fix, saves memory.',
          'Multiple Forms: pass data via constructor; ALWAYS call InitializeComponent() before setting label1.Text!'
        ],
        bn: [
          'WinForms হলো .NET/Mono-এর ডেস্কটপ GUI লাইব্রেরি (ওয়েব অ্যাপ নয়)।',
          'Form1.cs = ফর্ম; Program.cs = মেইন; Toolbox = কন্ট্রোল; Properties = কনফিগারেশন।',
          'ইভেন্ট সিগনেচার: (object sender, EventArgs e)। TextChanged, Click, Leave ইভেন্ট মনে রাখুন।',
          'Label ইনপুট বা মাউস/কীবোর্ড ইভেন্ট নেয় না। CheckBox একাধিক, RadioButton একটি, ComboBox ড্রপডাউন।',
          'LinkLabel-এ System.Diagnostics.Process.Start(); PictureBox-এ ImageLocation; Panel-এ Visible; Timer-এ Interval মিলিসেকেন্ডে।',
          'User Events = Publisher + Subscriber। User Controls = কোড পুনঃব্যবহার, সময় ও মেমোরি সাশ্রয়।',
          'Multiple Forms: Constructor দিয়ে ডেটা পাঠাতে হবে এবং অবশ্যই আগে InitializeComponent() কল করতে হবে।'
        ]
      }
    },
    {
      week: 'Week 12',
      title: { en: 'Database Concept, ADO.NET Architecture & CRUD', bn: 'ডাটাবেজ কনসেপ্ট, ADO.NET আর্কিটেকচার এবং CRUD' },
      slides: '19 slides',
      points: {
        en: [
          'ADO.NET = ActiveX Data Objects — bridge between front-end controls and back-end DB/XML.',
          'Providers: SqlClient (SQL Server), OracleClient, OleDb, Odbc.',
          'Connected Architecture stays connected (DataReader); Disconnected connects/disconnects automatically and uses DataSet.',
          '5 Core Classes: Connection (transactions + connection pooling), Command, DataReader (SELECT rows), DataAdapter (connects DataSet to DB), DataSet (heart of ADO.NET: DataTables + DataRelations).',
          'Command Methods: ExecuteReader (rows), ExecuteNonQuery (INSERT/UPDATE/DELETE), ExecuteScalar (single value), ExecuteXMLReader (XML stream).',
          'Standard Fill order: SqlConnection -> Open -> SqlCommand -> SqlDataAdapter -> DataSet -> sda.Fill(ds) -> Close.',
          'GridView: AutoGenerateColumns = false; DataSource = dt; CRUD uses ExecuteQuery (SELECT) & ExecuteUpdateQuery (INSERT/UPDATE/DELETE).'
        ],
        bn: [
          'ADO.NET = ActiveX Data Objects — ফ্রন্ট-এন্ড ও ব্যাক-এন্ড ডাটাবেজের সেতু।',
          'Connected = সারাক্ষণ যুক্ত (DataReader); Disconnected = অটো কানেক্ট/ডিসকানেক্ট + DataSet।',
          '৫টি মূল ক্লাস: Connection, Command, DataReader, DataAdapter, DataSet (ADO.NET-এর হৃদপিণ্ড)।',
          'Command-এর ৪টি মেথড: ExecuteReader, ExecuteNonQuery, ExecuteScalar, ExecuteXMLReader।',
          'Fill ক্রম: SqlConnection -> Open -> SqlCommand -> SqlDataAdapter -> DataSet -> Fill -> Close।',
          'GridView: AutoGenerateColumns = false; DataSource = dt; DELETE/UPDATE-এ অবশ্যই WHERE ক্লজ দিন।'
        ]
      }
    },
    {
      week: 'Week 13',
      title: { en: 'Layered Architecture, Tiers vs. Layers & Term Project', bn: 'Layered Architecture, Tiers বনাম Layers ও টার্ম প্রজেক্ট' },
      slides: '28 slides',
      points: {
        en: [
          'Layer = LOGICAL separation of concerns; Tier = PHYSICAL location/boundary (client/server).',
          '4 Layers: Data Layer (DAL + Entity Layer), Business Layer (BAL / Domain Layer), Service Layer (Framework Layer), Application Layer (Presentation Layer).',
          'Monolithic Application: N = 1, single unit of deployment, no logical/physical separation (e.g., MS Access).',
          'Advantages: Reuse (DAL), Team Segmentation, Maintainability, Isolated changes, Loose coupling.',
          'Disadvantages: Multi-server speed trade-off vs. single-machine in-process, complex design, skilled team needed, complex deployment.',
          'Slide 23 Rules: Presentation NEVER interacts directly with DB. Refs: BLL -> Presentation, DAL -> BLL, Service -> ALL other layers.',
          'Project Proposal: Entities/Attributes, User Stories, Data Dictionary, >=2 user types, Search, CRUD, Delegates, OOP, All Forms connected.'
        ],
        bn: [
          'Layer = লজিক্যাল বিভাজন; Tier = ফিজিক্যাল বাউন্ডারি (ক্লায়েন্ট/সার্ভার)।',
          '৪টি লেয়ার: Data (DAL + Entity), Business (Domain), Service (Framework), Application (Presentation)।',
          'Monolithic: N = 1, একক ডিপ্লয়মেন্ট ইউনিট (উদাহরণ: MS Access)।',
          'সুবিধা: পুনঃব্যবহার, টিম ভাগ, সহজ মেইনটেন্যান্স, Loose coupling। অসুবিধা: জটিল ডিজাইন ও ডিপ্লয়মেন্ট।',
          'নিয়ম (স্লাইড ২৩): Presentation সরাসরি DB-তে যাবে না। রেফারেন্স: BLL -> Presentation, DAL -> BLL, Service -> সব লেয়ার।'
        ]
      }
    }
  ],

  confusedConcepts: [
    {
      pair: 'var vs. dynamic',
      en: 'var (C# 3.0) = compile-time static type, must initialize, local only, IntelliSense YES, cannot change type. dynamic (C# 4.0) = runtime type (object), init optional, properties/return types OK, IntelliSense NO, can change type.',
      bn: 'var (C# 3.0) = কম্পাইল টাইম, মান দেওয়া বাধ্যতামূলক, শুধু লোকাল, IntelliSense আছে। dynamic (C# 4.0) = রানটাইম (object), মান ঐচ্ছিক, প্রোপার্টি/রিটার্ন বৈধ, IntelliSense নেই।'
    },
    {
      pair: 'Nullable.Value vs. GetValueOrDefault() vs. ??',
      en: '.Value crashes with InvalidOperationException if null; GetValueOrDefault() returns 0 safely; ?? lets you choose any fallback (i ?? 0) and convert to non-nullable int.',
      bn: 'null হলে .Value ক্র্যাশ করে (InvalidOperationException); GetValueOrDefault() নিরাপদে 0 দেয়; ?? দিয়ে যেকোনো ডিফল্ট মান বসানো যায়।'
    },
    {
      pair: 'Connected vs. Disconnected (ADO.NET)',
      en: 'Connected stays open using SqlDataReader (forward-only rows). Disconnected auto-connects/disconnects using SqlDataAdapter + DataSet (in-memory tables).',
      bn: 'Connected সারাক্ষণ ওপেন থাকে (SqlDataReader)। Disconnected অটো কানেক্ট/ডিসকানেক্ট হয়ে SqlDataAdapter ও DataSet ব্যবহার করে।'
    },
    {
      pair: 'ExecuteReader vs. ExecuteNonQuery vs. ExecuteScalar',
      en: 'ExecuteReader = SELECT rows; ExecuteNonQuery = INSERT/UPDATE/DELETE (returns int rows affected); ExecuteScalar = single value like COUNT(*).',
      bn: 'ExecuteReader = SELECT সারি; ExecuteNonQuery = INSERT/UPDATE/DELETE; ExecuteScalar = একটি মাত্র মান (যেমন COUNT(*))।'
    },
    {
      pair: 'Tier vs. Layer',
      en: 'Tier = PHYSICAL deployment boundary (machines/servers). Layer = LOGICAL separation of code responsibilities (UI, BLL, DAL, Service).',
      bn: 'Tier = ফিজিক্যাল মেশিন/সার্ভার বাউন্ডারি। Layer = কোডের লজিক্যাল বিভাজন (UI, BLL, DAL, Service)।'
    },
    {
      pair: 'CheckBox vs. RadioButton',
      en: 'CheckBox allows selecting 0, 1, or MULTIPLE options. RadioButton allows selecting ONLY ONE option inside a Panel or GroupBox.',
      bn: 'CheckBox-এ একাধিক অপশন সিলেক্ট করা যায়। RadioButton-এ একটি Panel/GroupBox-এ কেবল একটিই সিলেক্ট করা যায়।'
    }
  ],

  syntaxCheatSheet: [
    { label: 'Abstract Class & Override', code: 'abstract class Shape { public abstract double Area(); }\nclass Box : Shape { public override double Area() => 10; }' },
    { label: 'Nullable & ?? Operator', code: 'Nullable<int> a = null; // or int? a = null;\nint b = a ?? 0;\nint c = a.GetValueOrDefault();' },
    { label: 'WinForms Events & Multi-Form', code: 'private void button1_Click(object sender, EventArgs e) { MessageBox.Show(textBox1.Text); }\npublic MyNewForm(string t, string m) { InitializeComponent(); this.Text = t; label1.Text = m; }' },
    { label: 'ComboBox & LinkLabel', code: 'comboBox1.Items.Add("test1");\ncomboBox1.SelectedIndex = comboBox1.FindStringExact("test1");\nusing System.Diagnostics; Process.Start("https://www.google.com");' },
    { label: 'ADO.NET DataSet Fill', code: 'SqlConnection con = new SqlConnection(cs); con.Open();\nSqlCommand cmd = new SqlCommand("select * from person;", con);\nSqlDataAdapter sda = new SqlDataAdapter(cmd);\nDataSet ds = new DataSet(); sda.Fill(ds); con.Close();' },
    { label: 'DataGridView & CRUD', code: 'var dt = this.Da.ExecuteQuery(sql);\nthis.dgvMain.AutoGenerateColumns = false; this.dgvMain.DataSource = dt;\nint count = this.Da.ExecuteUpdateQuery("delete from table where id = \'" + id + "\';");' }
  ],

  examReminders: {
    mcq: {
      en: ['C# versions: Nullable = 2.0, var = 3.0, dynamic = 4.0', 'ADO = ActiveX Data Objects', 'DataSet = Heart of ADO.NET', 'Monolithic = N=1 (MS Access)', 'Label does NOT capture mouse/keyboard events', 'Timer Interval is in milliseconds'],
      bn: ['C# ভার্সন: Nullable = 2.0, var = 3.0, dynamic = 4.0', 'ADO = ActiveX Data Objects', 'DataSet = ADO.NET-এর হৃদপিণ্ড', 'Monolithic = N=1 (MS Access)', 'Label মাউস/কীবোর্ড ইভেন্ট নেয় না', 'Timer Interval মিলিসেকেন্ডে হয়']
    },
    output: {
      en: ['C# prints bool as capitalized True / False', 'GetValueOrDefault() on null int returns 0', 'dynamic + int adds numbers, dynamic(string) + int concatenates', 'ComboBox indices are 0-based', 'Default parameter applies when no argument is passed'],
      bn: ['C#-এ bool প্রিন্ট হয় True / False', 'null int-এ GetValueOrDefault() দেয় 0', 'dynamic স্ট্রিং হলে + কনক্যাটেনেশন করে', 'ComboBox ইনডেক্স ০ থেকে শুরু', 'আর্গুমেন্ট না দিলে ডিফল্ট প্যারামিটার কাজ করে']
    },
    error: {
      en: ['new AbstractClass() -> Compile error', 'int i = null; -> Compile error | i.Value on null -> InvalidOperationException', 'Nullable<Nullable<int>> -> Compile error', 'var x; or var x = null; or var field -> Compile error', 'Setting label1.Text BEFORE InitializeComponent() -> NullReferenceException', 'Missing WHERE in DELETE/UPDATE -> Wipes entire table', 'PresentationLayer referencing DAL directly -> Architectural violation'],
      bn: ['new AbstractClass() -> কম্পাইল এরর', 'int i = null; -> কম্পাইল এরর | null-এ i.Value -> InvalidOperationException', 'Nullable<Nullable<int>> -> কম্পাইল এরর', 'var x; বা var x = null; -> কম্পাইল এরর', 'InitializeComponent()-এর আগে label1.Text -> NullReferenceException', 'DELETE/UPDATE-এ WHERE বাদ -> পুরো টেবিল নষ্ট', 'Presentation থেকে সরাসরি DAL কল -> আর্কিটেকচারাল ভুল']
    }
  },

  flashcards: [
    { q: { en: 'What does Abstraction do in OOP?', bn: 'OOP-এ Abstraction কী করে?' }, a: { en: 'Hides implementation details and displays only essential features of an object.', bn: 'ইমপ্লিমেন্টেশন ডিটেইলস লুকিয়ে শুধু অবজেক্টের জরুরি ফিচার দেখায়।' } },
    { q: { en: 'What exception does `i.Value` throw when `Nullable<int> i = null;`?', bn: '`Nullable<int> i = null;` হলে `i.Value` কোন exception থ্রো করে?' }, a: { en: 'InvalidOperationException (at runtime).', bn: 'InvalidOperationException (রানটাইমে)।' } },
    { q: { en: 'Which C# versions introduced Nullable<T>, var, and dynamic?', bn: 'কোন কোন C# ভার্সনে Nullable<T>, var এবং dynamic এসেছে?' }, a: { en: 'Nullable<T> = C# 2.0 · var = C# 3.0 · dynamic = C# 4.0 (.NET 4.5).', bn: 'Nullable<T> = C# 2.0 · var = C# 3.0 · dynamic = C# 4.0।' } },
    { q: { en: 'Can `var` be used as a class field, property, parameter, or return type?', bn: '`var` কি field, property, parameter বা return type হিসেবে ব্যবহার করা যায়?' }, a: { en: 'NO — `var` is strictly for initialized local variables only. (`dynamic` CAN be used for properties & return types.)', bn: 'না — `var` শুধু লোকাল ভেরিয়েবলে। (`dynamic` প্রোপার্টি ও রিটার্ন টাইপে ব্যবহার করা যায়।)' } },
    { q: { en: 'Can WinForms be used to develop web applications?', bn: 'WinForms দিয়ে কি ওয়েব অ্যাপ্লিকেশন বানানো যায়?' }, a: { en: 'No — WinForms is ONLY for desktop Windows Forms rich client applications.', bn: 'না — WinForms শুধু ডেস্কটপ অ্যাপ্লিকেশনের জন্য।' } },
    { q: { en: 'Which namespace is required for `Process.Start("https://www.google.com")`?', bn: '`Process.Start()` কল করতে কোন namespace লাগে?' }, a: { en: 'using System.Diagnostics;', bn: 'using System.Diagnostics;' } },
    { q: { en: 'What are the 5 advantages of User Controls (Week 10-11 Slide 21)?', bn: 'User Controls-এর ৫টি সুবিধা কী কী?' }, a: { en: 'Code re-usability, Time saving, Less effort, Easy to find & fix bugs, Save memory.', bn: 'কোড পুনঃব্যবহার, সময় সাশ্রয়, কম পরিশ্রম, সহজে বাগ ফিক্স, মেমোরি সাশ্রয়।' } },
    { q: { en: 'What does ADO stand for, and what is the "heart of ADO.NET"?', bn: 'ADO-এর পূর্ণরূপ কী এবং "heart of ADO.NET" কোনটি?' }, a: { en: 'ActiveX Data Objects; DataSet is the heart of ADO.NET (collection of DataTables & DataRelations).', bn: 'ActiveX Data Objects; DataSet হলো ADO.NET-এর হৃদপিণ্ড।' } },
    { q: { en: 'Name all 4 Command class execute methods in ADO.NET.', bn: 'ADO.NET Command ক্লাসের ৪টি execute মেথডের নাম কী?' }, a: { en: 'ExecuteReader (rows), ExecuteNonQuery (INSERT/UPDATE/DELETE), ExecuteScalar (single value), ExecuteXMLReader (XML).', bn: 'ExecuteReader, ExecuteNonQuery, ExecuteScalar, ExecuteXMLReader।' } },
    { q: { en: 'What is the difference between a Tier and a Layer?', bn: 'Tier এবং Layer-এর পার্থক্য কী?' }, a: { en: 'Layer = Logical separation of concerns in code. Tier = Physical location/boundary where code runs.', bn: 'Layer = লজিক্যাল বিভাজন। Tier = ফিজিক্যাল বাউন্ডারি।' } },
    { q: { en: 'What is a Monolithic Application (Week 13 Slide 17)?', bn: 'Monolithic Application কী?' }, a: { en: 'N-tier where N = 1, single unit of deployment, no logical/physical separation (e.g., MS Access).', bn: 'N=1, একক ডিপ্লয়মেন্ট ইউনিট, কোনো বিভাজন নেই (উদাহরণ: MS Access)।' } },
    { q: { en: 'State the exact Slide 23 Visual Studio Layer Reference rules.', bn: 'স্লাইড ২৩-এর Visual Studio লেয়ার রেফারেন্স নিয়মটি বলুন।' }, a: { en: 'BLL -> PresentationLayer; DAL -> BusinessLogicLayer; ServiceLayer -> ALL other layers. Presentation NEVER talks to DB directly.', bn: 'BLL -> Presentation; DAL -> BLL; ServiceLayer -> সব লেয়ারে। Presentation সরাসরি DB-র সাথে যুক্ত হবে না।' } }
  ]
};

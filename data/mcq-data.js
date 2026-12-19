/* ============================================================
   OOP2 C# — Complete MCQ Question Bank (40 Verified Questions)
   Covers all 4 lecture decks (Week 06, 10-11, 12, 13)
   ============================================================ */

window.MCQ_DATA = [
  // ==================== WEEK 06 (12 MCQs) ====================
  {
    id: 'mcq-01', week: 'Week 06', topic: 'Abstraction & Abstract Class', difficulty: 'Easy',
    question: { en: 'What is the primary purpose of Abstraction in Object-Oriented Programming?', bn: 'Object-Oriented Programming-এ Abstraction-এর মূল উদ্দেশ্য কী?' },
    options: [
      'To hide implementation details and display only essential features of an object',
      'To store multiple data types in a single array',
      'To connect a desktop application directly to SQL Server',
      'To execute code only at runtime without compiling'
    ],
    correctIndex: 0,
    explanation: { en: 'Week 06 Slide 3 defines Abstraction as a principle of OOP used to hide implementation details and display only essential features of the object.', bn: 'Week 06 স্লাইড ৩ অনুযায়ী Abstraction ইমপ্লিমেন্টেশন ডিটেইলস লুকিয়ে রেখে অবজেক্টের শুধু জরুরি ফিচারগুলো দেখায়।' }
  },
  {
    id: 'mcq-02', week: 'Week 06', topic: 'Abstraction & Abstract Class', difficulty: 'Easy',
    question: { en: 'Which statement is TRUE about an abstract class in C#?', bn: 'C#-এ abstract class সম্পর্কে কোন বিবৃতিটি সঠিক?' },
    options: [
      'It can be instantiated directly using the new keyword',
      'It cannot be instantiated and is only meant to be sub-classed (inherited from)',
      'It cannot have any derived classes',
      'It is only used for value types'
    ],
    correctIndex: 1,
    explanation: { en: 'Slide 4 states that an abstract class cannot be instantiated; it is only to be sub-classed (inherited from) and enforces hierarchies for all subclasses.', bn: 'স্লাইড ৪ অনুযায়ী abstract class থেকে সরাসরি অবজেক্ট বানানো যায় না; এটি শুধু sub-class (inherit) করার জন্য ব্যবহৃত হয়।' }
  },
  {
    id: 'mcq-03', week: 'Week 06', topic: 'Abstraction & Abstract Class', difficulty: 'Medium',
    question: { en: 'What is the key advantage of using an abstract class mentioned in Week 06 Slide 4?', bn: 'Week 06 স্লাইড ৪ অনুযায়ী abstract class ব্যবহারের মূল সুবিধা কী?' },
    options: [
      'It eliminates the need for constructors',
      'It bypasses compile-time type checking',
      'It enforces certain hierarchies for all subclasses',
      'It allows assigning null to int variables'
    ],
    correctIndex: 2,
    explanation: { en: 'Slide 4 specifically highlights: "The advantage is that it enforces certain hierarchies for all the subclasses."', bn: 'স্লাইড ৪-এ স্পষ্ট বলা আছে: abstract class সব সাবক্লাসের জন্য নির্দিষ্ট হায়ারার্কি নিশ্চিত করে।' }
  },
  {
    id: 'mcq-04', week: 'Week 06', topic: 'Nullable Types', difficulty: 'Easy',
    question: { en: 'What happens if you write `int i = null;` in C#?', bn: 'C#-এ `int i = null;` লিখলে কী ঘটবে?' },
    options: [
      'i is automatically set to 0',
      'It gives a compile-time error because value types cannot be assigned null',
      'It throws NullReferenceException at runtime',
      'It converts int into a string'
    ],
    correctIndex: 1,
    explanation: { en: 'Slide 5 states: a value type cannot be assigned a null value, so `int i = null;` gives a compile-time error.', bn: 'স্লাইড ৫ অনুযায়ী value type-এ null রাখা যায় না, তাই `int i = null;` compile-time error দেয়।' }
  },
  {
    id: 'mcq-05', week: 'Week 06', topic: 'Nullable Types', difficulty: 'Medium',
    question: { en: 'Which version of C# introduced Nullable<T> types?', bn: 'C#-এর কোন ভার্সনে Nullable<T> টাইপ প্রথম যুক্ত হয়?' },
    options: ['C# 1.0', 'C# 2.0', 'C# 3.0', 'C# 4.0'],
    correctIndex: 1,
    explanation: { en: 'Slide 5 notes that C# 2.0 introduced nullable types (`Nullable<T>`). (C# 3.0 added `var`, C# 4.0 added `dynamic`).', bn: 'স্লাইড ৫ অনুযায়ী C# 2.0-এ nullable types এসেছে। (C# 3.0-এ var এবং C# 4.0-এ dynamic)।' }
  },
  {
    id: 'mcq-06', week: 'Week 06', topic: 'Nullable Types', difficulty: 'Medium',
    question: { en: 'What exception is thrown at runtime if `Nullable<int> i = null;` and you access `i.Value`?', bn: '`Nullable<int> i = null;` হলে `i.Value` অ্যাক্সেস করলে রানটাইমে কোন exception হয়?' },
    options: ['NullReferenceException', 'ArgumentNullException', 'InvalidOperationException', 'FormatException'],
    correctIndex: 2,
    explanation: { en: 'Slides 8 and 12 explicitly state that accessing `.Value` on a null nullable type throws `InvalidOperationException` at runtime.', bn: 'স্লাইড ৮ ও ১২-এ স্পষ্ট বলা আছে: null থাকা অবস্থায় `.Value` কল করলে রানটাইমে `InvalidOperationException` হয়।' }
  },
  {
    id: 'mcq-07', week: 'Week 06', topic: 'Nullable Operators', difficulty: 'Easy',
    question: { en: 'Given `int? i = null; int j = i ?? 0;`, what value is assigned to `j`?', bn: '`int? i = null; int j = i ?? 0;` হলে `j`-এর মান কত হবে?' },
    options: ['null', '0', 'Throws InvalidOperationException', 'Compile-time error'],
    correctIndex: 1,
    explanation: { en: 'Slide 11 shows the `??` null-coalescing operator: since `i` is null, `??` safely assigns the fallback value `0` to non-nullable `int j`.', bn: 'স্লাইড ১১ অনুযায়ী `i` null হওয়ায় `??` অপারেটর নিরাপদে ডানপাশের `0` মানটি `j`-তে অ্যাসাইন করে।' }
  },
  {
    id: 'mcq-08', week: 'Week 06', topic: 'Nullable Operators', difficulty: 'Hard',
    question: { en: 'Which of the following is NOT allowed in C# and produces a compile-time error?', bn: 'নিচের কোনটি C#-এ অনুমোদিত নয় এবং compile-time error দেয়?' },
    options: [
      'int? x = null;',
      'double? d = 5.5;',
      'Nullable<Nullable<int>> n;',
      'Console.WriteLine(x.GetValueOrDefault());'
    ],
    correctIndex: 2,
    explanation: { en: 'Slide 12 states: "Nested nullable types are not allowed. Nullable<Nullable<int>> i; will give a compile time error."', bn: 'স্লাইড ১২ অনুযায়ী নেস্টেড nullable টাইপ (`Nullable<Nullable<int>>`) অবৈধ এবং compile-time error দেয়।' }
  },
  {
    id: 'mcq-09', week: 'Week 06', topic: 'var Keyword', difficulty: 'Easy',
    question: { en: 'When is the actual type of a `var` variable determined in C#?', bn: 'C#-এ `var` ভেরিয়েবলের প্রকৃত টাইপ কখন নির্ধারিত হয়?' },
    options: ['At runtime by the CLR', 'At compile time by the compiler', 'Only when GetType() is called', 'Never—it stays untyped like JavaScript'],
    correctIndex: 1,
    explanation: { en: 'Slides 13–14 and 22 confirm that `var` is statically/strongly typed—the compiler determines its exact type at compile time from the initialization value.', bn: 'স্লাইড ১৩–১৪ ও ২২ অনুযায়ী `var` স্ট্যাটিক ও strongly typed—কম্পাইল টাইমেই কম্পাইলার এর টাইপ ঠিক করে দেয়।' }
  },
  {
    id: 'mcq-10', week: 'Week 06', topic: 'var Keyword', difficulty: 'Medium',
    question: { en: 'Which of the following declarations using `var` is VALID?', bn: '`var` ব্যবহার করে নিচের কোন ডিক্লারেশনটি সঠিক?' },
    options: [
      'var x;',
      'var y = null;',
      'public var GetValue() { return 10; }',
      'var student = new { Id = 1, Name = "A" };'
    ],
    correctIndex: 3,
    explanation: { en: 'Slides 15–16 state `var` must be initialized in the same statement, cannot be initialized to null, cannot be a return type, and MUST be used for anonymous types.', bn: 'স্লাইড ১৫–১৬ অনুযায়ী `var` সাথে সাথে ইনিশিয়ালাইজ করতে হয়, null দেওয়া যায় না, রিটার্ন টাইপ হয় না, তবে anonymous type-এর জন্য ব্যবহার করা যায়।' }
  },
  {
    id: 'mcq-11', week: 'Week 06', topic: 'dynamic vs var', difficulty: 'Medium',
    question: { en: 'In most cases, what type does the C# compiler compile a `dynamic` variable into?', bn: 'বেশিরভাগ ক্ষেত্রে C# কম্পাইলার `dynamic` ভেরিয়েবলকে কোন টাইপে কম্পাইল করে?' },
    options: ['var', 'object', 'string', 'Nullable<T>'],
    correctIndex: 1,
    explanation: { en: 'Slide 19 states: "The compiler compiles dynamic types into object types in most cases" (e.g., `object dynamicVariable = 1;`).', bn: 'স্লাইড ১৯ অনুযায়ী কম্পাইলার বেশিরভাগ ক্ষেত্রে `dynamic` টাইপকে `object` টাইপে কম্পাইল করে।' }
  },
  {
    id: 'mcq-12', week: 'Week 06', topic: 'dynamic vs var', difficulty: 'Hard',
    question: { en: 'Which combination correctly describes `dynamic` in C#?', bn: 'C#-এ `dynamic` সম্পর্কে নিচের কোন সমন্বয়টি সঠিক?' },
    options: [
      'C# 3.0 · Compile-time error checking · IntelliSense available',
      'C# 4.0 · Runtime error checking · IntelliSense NOT available · Allowed for properties & return types',
      'C# 2.0 · Must be initialized at declaration · Local variables only',
      'C# 4.0 · Cannot change type after first assignment'
    ],
    correctIndex: 1,
    explanation: { en: 'Slides 22–24 summarize `dynamic`: C# 4.0, dynamically typed, no init required, errors caught at runtime, no IntelliSense, and allowed for properties and return values.', bn: 'স্লাইড ২২–২৪ অনুযায়ী `dynamic` C# 4.0-এ এসেছে, রানটাইমে এরর ধরে, IntelliSense নেই এবং প্রোপার্টি ও রিটার্ন টাইপে ব্যবহার করা যায়।' }
  },

  // ==================== WEEK 10-11 (11 MCQs) ====================
  {
    id: 'mcq-13', week: 'Week 10-11', topic: 'WinForms Basics', difficulty: 'Easy',
    question: { en: 'What type of applications can be developed using Windows Forms (WinForms)?', bn: 'Windows Forms (WinForms) দিয়ে কোন ধরনের অ্যাপ্লিকেশন তৈরি করা যায়?' },
    options: [
      'Only Web Applications',
      'Only Windows Forms Desktop Applications (not web applications)',
      'Only Mobile Android Applications',
      'Only SQL Server Stored Procedures'
    ],
    correctIndex: 1,
    explanation: { en: 'Week 10-11 Slide 4 states: "WinForms can be used only to develop the Windows Forms Applications not web applications."', bn: 'স্লাইড ৪-এ স্পষ্ট বলা আছে: WinForms কেবল ডেস্কটপ Windows Forms অ্যাপ তৈরির জন্য, ওয়েব অ্যাপের জন্য নয়।' }
  },
  {
    id: 'mcq-14', week: 'Week 10-11', topic: 'WinForms Basics', difficulty: 'Easy',
    question: { en: 'In Visual Studio for a WinForms project, which panel is used to configure a control\'s Size, Color, Name, and Text?', bn: 'Visual Studio-র কোন প্যানেলে কন্ট্রোলের Size, Color, Name এবং Text কনফিগার করা হয়?' },
    options: ['Toolbox Panel', 'Properties Panel', 'Output Panel', 'Error List Panel'],
    correctIndex: 1,
    explanation: { en: 'Slide 9 states: "In properties panel you can configure your controls like their size, color, name etc." while Toolbox lists available controls.', bn: 'স্লাইড ৯ অনুযায়ী Properties প্যানেলে কন্ট্রোলের Size, Color, Name ইত্যাদি সেট করা হয় এবং Toolbox-এ সব কন্ট্রোল থাকে।' }
  },
  {
    id: 'mcq-15', week: 'Week 10-11', topic: 'WinForms Basics', difficulty: 'Easy',
    question: { en: 'In Solution Explorer of a new WinForms project, which file is the main entry-point program?', bn: 'নতুন WinForms প্রজেক্টের Solution Explorer-এ কোন ফাইলটি মেইন প্রোগ্রাম?' },
    options: ['App.config', 'Form1.cs', 'Program.cs', 'Toolbox.cs'],
    correctIndex: 2,
    explanation: { en: 'Slide 8 labels `Form1.cs` as "The Form component" and `Program.cs` as "Name of the main program".', bn: 'স্লাইড ৮-এ `Form1.cs`-কে ফর্ম কম্পোনেন্ট এবং `Program.cs`-কে মেইন প্রোগ্রাম হিসেবে দেখানো হয়েছে।' }
  },
  {
    id: 'mcq-16', week: 'Week 10-11', topic: 'WinForms Events', difficulty: 'Medium',
    question: { en: 'When does the `Leave` event of a TextBox occur in Windows Forms?', bn: 'Windows Forms-এ TextBox-এর `Leave` ইভেন্ট কখন ঘটে?' },
    options: [
      'When the user closes Visual Studio',
      'When the control is no longer the active control of the form',
      'Every time a key is pressed',
      'When the form first loads'
    ],
    correctIndex: 1,
    explanation: { en: 'Slide 10 Properties screenshot explicitly defines Leave: "Occurs when the control is no longer the active control of the form."', bn: 'স্লাইড ১০-এর Properties স্ক্রিনশটে লেখা আছে: কন্ট্রোলটি ফর্মের অ্যাক্টিভ কন্ট্রোল না থাকলে Leave ইভেন্ট ঘটে।' }
  },
  {
    id: 'mcq-17', week: 'Week 10-11', topic: 'WinForms Events', difficulty: 'Easy',
    question: { en: 'Which method displays a popup dialog box showing the text inside `textBox1`?', bn: 'কোন মেথডটি পপআপ বক্সে `textBox1`-এর লেখা প্রদর্শন করে?' },
    options: ['Console.WriteLine(textBox1.Text);', 'MessageBox.Show(textBox1.Text);', 'Form.Alert(textBox1.Text);', 'Label.Print(textBox1.Text);'],
    correctIndex: 1,
    explanation: { en: 'Slide 11 demonstrates `MessageBox.Show(textBox1.Text);` inside `button1_Click`.', bn: 'স্লাইড ১১-তে `button1_Click`-এর ভেতরে `MessageBox.Show(textBox1.Text);` দেখানো হয়েছে।' }
  },
  {
    id: 'mcq-18', week: 'Week 10-11', topic: 'Core Controls', difficulty: 'Medium',
    question: { en: 'Which WinForms control does NOT participate in user input or capture mouse/keyboard events?', bn: 'কোন WinForms কন্ট্রোল ইউজার ইনপুট নেয় না এবং মাউস বা কীবোর্ড ইভেন্ট ক্যাপচার করে না?' },
    options: ['TextBox', 'Label', 'Button', 'ComboBox'],
    correctIndex: 1,
    explanation: { en: 'Slide 12 states: "Label control does not participate in user input or capture mouse or keyboard events."', bn: 'স্লাইড ১২-এ বলা আছে: Label কন্ট্রোল ইউজার ইনপুট বা মাউস/কীবোর্ড ইভেন্টে অংশ নেয় না।' }
  },
  {
    id: 'mcq-19', week: 'Week 10-11', topic: 'Core Controls', difficulty: 'Medium',
    question: { en: 'How do CheckBox and RadioButton differ in selection behavior?', bn: 'সিলেকশনের দিক থেকে CheckBox এবং RadioButton-এর পার্থক্য কী?' },
    options: [
      'CheckBox allows single or multiple selections; RadioButton allows only one option within a group container',
      'RadioButton allows multiple selections; CheckBox allows only one',
      'Both allow only one selection',
      'CheckBox is used only for dates'
    ],
    correctIndex: 0,
    explanation: { en: 'Slides 12–13: CheckBox allows selecting single or multiple items; RadioButton provides a round interface to select one option from a group (in a Panel or GroupBox).', bn: 'স্লাইড ১২–১৩: CheckBox দিয়ে এক বা একাধিক সিলেক্ট করা যায়; RadioButton-এ একটি গ্রুপে কেবল একটিই সিলেক্ট করা যায়।' }
  },
  {
    id: 'mcq-20', week: 'Week 10-11', topic: 'Advanced Controls', difficulty: 'Medium',
    question: { en: 'Which property of `PictureBox` is used in Slide 14 to load an image from a file path?', bn: 'স্লাইড ১৪ অনুযায়ী ফাইল পাথ থেকে ছবি লোড করতে `PictureBox`-এর কোন প্রোপার্টি ব্যবহৃত হয়?' },
    options: ['ImageSource', 'ImageLocation', 'FilePath', 'PhotoUrl'],
    correctIndex: 1,
    explanation: { en: 'Slide 14 shows `pictureBox1.ImageLocation = @"C:\\Users\\...\\image.jpg";`.', bn: 'স্লাইড ১৪-তে `pictureBox1.ImageLocation = @"...";` ব্যবহার করা হয়েছে।' }
  },
  {
    id: 'mcq-21', week: 'Week 10-11', topic: 'Advanced Controls', difficulty: 'Medium',
    question: { en: 'In a WinForms `Timer` control, what unit is the `Interval` property specified in?', bn: 'WinForms `Timer` কন্ট্রোলের `Interval` প্রোপার্টির একক কী?' },
    options: ['Seconds', 'Minutes', 'Milliseconds', 'Nanoseconds'],
    correctIndex: 2,
    explanation: { en: 'Slide 17 Properties panel states: "Interval: The frequency of Elapsed events in milliseconds." (e.g., 100 ms).', bn: 'স্লাইড ১৭-এর Properties প্যানেলে লেখা আছে: Interval মিলিসেকেন্ডে নির্ধারিত হয়।' }
  },
  {
    id: 'mcq-22', week: 'Week 10-11', topic: 'User Controls & Events', difficulty: 'Easy',
    question: { en: 'In User-Defined Events (Slide 19), what are the roles of Publisher and Subscriber?', bn: 'User-Defined Events (স্লাইড ১৯)-এ Publisher এবং Subscriber-এর ভূমিকা কী?' },
    options: [
      'Publisher handles the event; Subscriber raises the event',
      'Publisher raises (launches) the event and notifies; Subscriber attends (handles) the event',
      'Both only read SQL tables',
      'Publisher deletes controls; Subscriber creates forms'
    ],
    correctIndex: 1,
    explanation: { en: 'Slide 19 explains: the publisher launches (raises) an event and notifies subscribers, and subscribers attend (handle) the event.', bn: 'স্লাইড ১৯ অনুযায়ী Publisher ইভেন্ট raise করে ও নোটিফাই করে, আর Subscriber ইভেন্ট handle করে।' }
  },
  {
    id: 'mcq-23', week: 'Week 10-11', topic: 'Multiple Forms', difficulty: 'Hard',
    question: { en: 'According to Slide 23, how do you pass values from Form1 to a second Form (`MyNewForm`)?', bn: 'স্লাইড ২৩ অনুযায়ী Form1 থেকে দ্বিতীয় ফর্ম (`MyNewForm`)-এ ডেটা কীভাবে পাঠানো হয়?' },
    options: [
      'By using a static SQL table only',
      'By passing values through the second Form\'s parameterized constructor (after calling InitializeComponent())',
      'By deleting Program.cs',
      'By putting both forms inside a Label'
    ],
    correctIndex: 1,
    explanation: { en: 'Slide 23 shows `public MyNewForm(string title, string txt)` calling `InitializeComponent();`, then `this.Text = title;` and `label1.Text = txt;`.', bn: 'স্লাইড ২৩ অনুযায়ী দ্বিতীয় ফর্মের constructor-এ প্যারামিটার পাঠিয়ে (এবং আগে InitializeComponent() কল করে) ডেটা পাঠানো হয়।' }
  },

  // ==================== WEEK 12 (9 MCQs) ====================
  {
    id: 'mcq-24', week: 'Week 12', topic: 'ADO.NET Architecture', difficulty: 'Easy',
    question: { en: 'What does the acronym ADO stand for in ADO.NET?', bn: 'ADO.NET-এ ADO-এর পূর্ণরূপ কী?' },
    options: ['ActiveX Data Objects', 'Advanced Database Operations', 'Automated Data Output', 'Application Data Object'],
    correctIndex: 0,
    explanation: { en: 'Week 12 Slide 4 explicitly states: "ADO is the acronym for ActiveX Data Objects."', bn: 'Week 12 স্লাইড ৪-এ স্পষ্ট লেখা আছে: ADO-এর পূর্ণরূপ ActiveX Data Objects।' }
  },
  {
    id: 'mcq-25', week: 'Week 12', topic: 'ADO.NET Architecture', difficulty: 'Medium',
    question: { en: 'What is the key difference between Connected and Disconnected architecture in ADO.NET?', bn: 'ADO.NET-এ Connected এবং Disconnected আর্কিটেকচারের মূল পার্থক্য কী?' },
    options: [
      'Connected uses DataSet; Disconnected uses DataReader',
      'Connected stays connected throughout processing; Disconnected connects/disconnects automatically and uses a temporary DataSet on the app side',
      'Disconnected cannot work with SQL Server',
      'Connected never uses a Connection object'
    ],
    correctIndex: 1,
    explanation: { en: 'Slide 5 explains: Connected stays connected throughout processing; Disconnected automatically connects/disconnects and holds temporary data in a DataSet.', bn: 'স্লাইড ৫ অনুযায়ী Connected পুরো প্রসেসিং জুড়ে যুক্ত থাকে, আর Disconnected স্বয়ংক্রিয়ভাবে কানেক্ট/ডিসকানেক্ট হয়ে অ্যাপের দিকে DataSet ব্যবহার করে।' }
  },
  {
    id: 'mcq-26', week: 'Week 12', topic: 'ADO.NET Architecture', difficulty: 'Easy',
    question: { en: 'Which ADO.NET data provider namespace is used to connect specifically to MS SQL Server?', bn: 'MS SQL Server-এর সাথে কানেক্ট করতে ADO.NET-এর কোন প্রোভাইডার ব্যবহৃত হয়?' },
    options: ['System.Data.OracleClient', 'System.Data.SqlClient', 'System.Data.Odbc', 'System.Data.OleDb'],
    correctIndex: 1,
    explanation: { en: 'Slide 5 diagram maps `System.Data.SqlClient` directly to `SQL Server`.', bn: 'স্লাইড ৫-এর ডায়াগ্রাম অনুযায়ী `System.Data.SqlClient` সরাসরি SQL Server-এর সাথে যুক্ত হয়।' }
  },
  {
    id: 'mcq-27', week: 'Week 12', topic: 'ADO.NET Classes', difficulty: 'Medium',
    question: { en: 'Which Command class method should you use to execute an INSERT, UPDATE, or DELETE statement?', bn: 'INSERT, UPDATE বা DELETE কুয়েরি চালাতে Command ক্লাসের কোন মেথড ব্যবহার করা হয়?' },
    options: ['ExecuteReader', 'ExecuteNonQuery', 'ExecuteScalar', 'ExecuteXMLReader'],
    correctIndex: 1,
    explanation: { en: 'Slide 9 defines `ExecuteNonQuery`: executes commands that change data in the database such as INSERT, UPDATE, or DELETE.', bn: 'স্লাইড ৯ অনুযায়ী ডেটা পরিবর্তনকারী কুয়েরি (INSERT, UPDATE, DELETE) চালাতে `ExecuteNonQuery` ব্যবহৃত হয়।' }
  },
  {
    id: 'mcq-28', week: 'Week 12', topic: 'ADO.NET Classes', difficulty: 'Medium',
    question: { en: 'Which Command class method returns ONLY a single value (such as a row count or calculated value)?', bn: 'Command ক্লাসের কোন মেথড শুধুমাত্র একটি একক মান (যেমন row count) রিটার্ন করে?' },
    options: ['ExecuteReader', 'ExecuteNonQuery', 'ExecuteScalar', 'Fill'],
    correctIndex: 2,
    explanation: { en: 'Slide 9 states: "`ExecuteScalar`: This method only returns a single value. This kind of query returns a count of rows or a calculated value."', bn: 'স্লাইড ৯ অনুযায়ী `ExecuteScalar` কেবল একটি একক মান (যেমন সারি সংখ্যা বা গণনাকৃত মান) রিটার্ন করে।' }
  },
  {
    id: 'mcq-29', week: 'Week 12', topic: 'ADO.NET Classes', difficulty: 'Easy',
    question: { en: 'Which class is described in Slide 11 as "the heart of ADO.NET" containing DataTable and DataRelation collections?', bn: 'স্লাইড ১১-এ কোন ক্লাসকে "the heart of ADO.NET" বলা হয়েছে?' },
    options: ['Connection', 'Command', 'DataReader', 'DataSet'],
    correctIndex: 3,
    explanation: { en: 'Slide 11 states: "The DataSet is the heart of ADO.NET. The DataSet is essentially a collection of DataTable objects... and a Relations collection."', bn: 'স্লাইড ১১-এ বলা আছে DataSet হলো ADO.NET-এর হৃদপিণ্ড, যা DataTable ও DataRelation-এর সমষ্টি।' }
  },
  {
    id: 'mcq-30', week: 'Week 12', topic: 'ADO.NET Classes', difficulty: 'Medium',
    question: { en: 'Which ADO.NET class bridges a disconnected DataSet with the underlying database tables?', bn: 'কোন ADO.NET ক্লাসটি ডিসকানেক্টেড DataSet-কে ডাটাবেজের সাথে যুক্ত করে?' },
    options: ['DataAdapter', 'DataReader', 'DataRow', 'SqlException'],
    correctIndex: 0,
    explanation: { en: 'Slide 11 states: "The DataAdapter is used to connect DataSets to databases." (e.g., `sda.Fill(ds);` on Slide 12).', bn: 'স্লাইড ১১ অনুযায়ী `DataAdapter` দিয়ে `DataSet`-কে ডাটাবেজের সাথে সংযুক্ত করা হয় (যেমন `sda.Fill(ds);`)।' }
  },
  {
    id: 'mcq-31', week: 'Week 12', topic: 'ADO.NET CRUD', difficulty: 'Medium',
    question: { en: 'In Slide 12, what is the correct sequence to populate a `DataSet` from SQL Server?', bn: 'স্লাইড ১২ অনুযায়ী SQL Server থেকে `DataSet` পূরণ করার সঠিক ক্রম কোনটি?' },
    options: [
      'sda.Fill(ds) -> sqlcon.Open() -> new SqlCommand()',
      'new SqlConnection -> sqlcon.Open() -> new SqlCommand -> new SqlDataAdapter -> sda.Fill(ds) -> sqlcon.Close()',
      'sqlcon.Close() -> sda.Fill(ds) -> sqlcon.Open()',
      'new DataSet -> ExecuteScalar -> sqlcon.Open()'
    ],
    correctIndex: 1,
    explanation: { en: 'Slide 12 creates SqlConnection, calls Open(), creates SqlCommand and SqlDataAdapter, calls sda.Fill(ds), and finally calls sqlcon.Close().', bn: 'স্লাইড ১২ অনুযায়ী SqlConnection তৈরি ও Open(), এরপর SqlCommand, SqlDataAdapter, sda.Fill(ds) এবং শেষে sqlcon.Close()।' }
  },
  {
    id: 'mcq-32', week: 'Week 12', topic: 'ADO.NET CRUD', difficulty: 'Hard',
    question: { en: 'In Slide 14 (`PopulateGridView`), why is `this.dgvMain.AutoGenerateColumns = false;` set before binding `DataSource`?', bn: 'স্লাইড ১৪-এ `DataSource` বাইন্ড করার আগে `AutoGenerateColumns = false;` কেন সেট করা হয়?' },
    options: [
      'To delete all rows from the SQL table',
      'To prevent DataGridView from auto-creating duplicate columns when custom designer columns are already defined',
      'To disable the SQL connection',
      'To convert DataTable into XML'
    ],
    correctIndex: 1,
    explanation: { en: 'When you design custom DataGridView columns in Visual Studio, setting `AutoGenerateColumns = false;` ensures only your designed columns display the bound `DataTable` (`dt`).', bn: 'ডিজাইনারে আগে থেকে কাস্টম কলাম তৈরি করা থাকলে `AutoGenerateColumns = false;` দিলে ডুপ্লিকেট কলাম তৈরি হয় না।' }
  },

  // ==================== WEEK 13 (8 MCQs) ====================
  {
    id: 'mcq-33', week: 'Week 13', topic: 'Tiers vs Layers', difficulty: 'Easy',
    question: { en: 'What is the fundamental difference between a Tier and a Layer in software architecture?', bn: 'সফটওয়্যার আর্কিটেকচারে Tier এবং Layer-এর মূল পার্থক্য কী?' },
    options: [
      'Tiers are logical code separations; Layers are physical servers',
      'Layers are logical separations of concerns; Tiers refer to physical locations/boundaries where code runs',
      'Tiers only exist in C#; Layers only exist in SQL',
      'There is no difference whatsoever'
    ],
    correctIndex: 1,
    explanation: { en: 'Week 13 Slides 4–6 emphasize: Layers = logical separation of concerns in code; Tiers = physical structure/boundaries (like physical client and physical server).', bn: 'Week 13 স্লাইড ৪–৬ অনুযায়ী Layer হলো লজিক্যাল বিভাজন এবং Tier হলো ফিজিক্যাল বাউন্ডারি (যেমন ক্লায়েন্ট ও সার্ভার মেশিন)।' }
  },
  {
    id: 'mcq-34', week: 'Week 13', topic: 'Monolithic Application', difficulty: 'Easy',
    question: { en: 'Which description accurately matches a Monolithic Application (Slide 17)?', bn: 'স্লাইড ১৭ অনুযায়ী Monolithic Application-এর সঠিক বর্ণনা কোনটি?' },
    options: [
      'N-tier where N = 1, single unit of deployment, no logical or physical separation of concerns',
      'Always split across 4 separate physical servers',
      'Uses separate Presentation, BLL, DAL, and Service projects',
      'Cannot contain a database'
    ],
    correctIndex: 0,
    explanation: { en: 'Slide 17 defines Monolithic Application as N-tier where N = 1, single unit of deployment, no logical/physical separation, all parts in one assembly (e.g., MS Access).', bn: 'স্লাইড ১৭ অনুযায়ী Monolithic হলো N=1, একটি মাত্র ডিপ্লয়মেন্ট ইউনিট যেখানে কোনো লজিক্যাল বা ফিজিক্যাল বিভাজন নেই।' }
  },
  {
    id: 'mcq-35', week: 'Week 13', topic: 'Four Layers', difficulty: 'Easy',
    question: { en: 'Which layer is also known as the DAL (Data Abstraction Layer) and may incorporate the Entity Layer?', bn: 'কোন লেয়ারটি DAL (Data Abstraction Layer) নামেও পরিচিত এবং Entity Layer ধারণ করতে পারে?' },
    options: ['Application Layer', 'Business Layer', 'Data Layer', 'Service Layer'],
    correctIndex: 2,
    explanation: { en: 'Slide 9 states: "The data layer is also referred to as the DAL, or data abstraction layer... Sometimes this layer also incorporates Entity layer."', bn: 'স্লাইড ৯ অনুযায়ী Data Layer-কে DAL বলা হয় এবং এতে প্রায়ই Entity Layer অন্তর্ভুক্ত থাকে।' }
  },
  {
    id: 'mcq-36', week: 'Week 13', topic: 'Four Layers', difficulty: 'Medium',
    question: { en: 'Which layer is also called the "Domain Layer" and encapsulates all business logic?', bn: 'কোন লেয়ারটিকে "Domain Layer"-ও বলা হয় এবং যা সব বিজনেস লজিক এনক্যাপসুলেট করে?' },
    options: ['Business Layer', 'Presentation Layer', 'Data Access Layer', 'Physical Tier'],
    correctIndex: 0,
    explanation: { en: 'Slide 10 states: "The business layer is also referred to as business abstraction layer. Sometimes it is also referred to as the domain layer."', bn: 'স্লাইড ১০ অনুযায়ী Business Layer-কে Business Abstraction Layer বা Domain Layer বলা হয়।' }
  },
  {
    id: 'mcq-37', week: 'Week 13', topic: 'Four Layers', difficulty: 'Medium',
    question: { en: 'Which layer is also known as the "Framework Layer" and abstracts communication with web services or third-party APIs?', bn: 'কোন লেয়ারটি "Framework Layer" নামেও পরিচিত এবং ওয়েব সার্ভিস বা থার্ড-পার্টি API-এর সাথে যোগাযোগ করে?' },
    options: ['Data Layer', 'Service Layer', 'Application Layer', 'Entity Layer'],
    correctIndex: 1,
    explanation: { en: 'Slide 11 states: Service Layer abstracts communication between services (web services, 3rd-party APIs), provides consistent send/receive/error handling, and is also known as the framework layer.', bn: 'স্লাইড ১১ অনুযায়ী Service Layer-কে Framework Layer বলা হয় এবং এটি ওয়েব সার্ভিস/API যোগাযোগ হ্যান্ডেল করে।' }
  },
  {
    id: 'mcq-38', week: 'Week 13', topic: 'Advantages & Disadvantages', difficulty: 'Hard',
    question: { en: 'According to Slide 16, why can adding multiple physical servers sometimes hurt raw speed compared to a single machine?', bn: 'স্লাইড ১৬ অনুযায়ী একাধিক সার্ভার যোগ করলে কখনো কখনো স্পিড কমে যেতে পারে কেন?' },
    options: [
      'Because C# does not support multiple servers',
      'Because the fastest an application can perform is when all its processes run in-process on a single machine',
      'Because SQL Server only works on monoliths',
      'Because Presentation Layer cannot call BLL'
    ],
    correctIndex: 1,
    explanation: { en: 'Slide 16 states: "In reality the fastest an application can perform is when all its processes are in-process in a single machine" (cross-tier network hops add latency).', bn: 'স্লাইড ১৬ অনুযায়ী সব প্রসেস এক মেশিনে in-process চললে সবচেয়ে দ্রুত কাজ করে; একাধিক সার্ভারে ভাগ করলে নেটওয়ার্ক ওভারহেড বাড়ে।' }
  },
  {
    id: 'mcq-39', week: 'Week 13', topic: 'Layer Rules & References', difficulty: 'Hard',
    question: { en: 'According to Slide 23 ("Common Rules to practice"), which reference chain is CORRECT in a 4-project Visual Studio solution?', bn: 'স্লাইড ২৩-এর নিয়ম অনুযায়ী ৪-প্রজেক্ট Visual Studio সলিউশনে সঠিক রেফারেন্স কোনটি?' },
    options: [
      'Presentation Layer interacts directly with SQL Server without BLL',
      'Add reference of BLL to Presentation Layer, DAL to BLL, and Service Layer to all other layers',
      'Add reference of Presentation Layer to DAL only',
      'No layer should reference any other layer'
    ],
    correctIndex: 1,
    explanation: { en: 'Slide 23 states: Presentation Layer has NO direct interaction with the database; add reference of Business Logic Layer to Presentation Layer, Data Access Layer to Business Logic Layer, and Service Layer to all other layers.', bn: 'স্লাইড ২৩ অনুযায়ী Presentation সরাসরি DB-র সাথে যুক্ত হবে না; BLL -> Presentation, DAL -> BLL, এবং Service Layer সব লেয়ারে রেফারেন্স করতে হবে।' }
  },
  {
    id: 'mcq-40', week: 'Week 13', topic: 'Project Proposal', difficulty: 'Easy',
    question: { en: 'Which of the following is a mandatory requirement listed on the Term Project Proposal Form (Slide 25)?', bn: 'স্লাইড ২৫-এর Term Project Proposal Form-এ নিচের কোনটি বাধ্যতামূলক রিকোয়ারমেন্ট?' },
    options: [
      'At least 2 types of User, Database CRUD operations, Search option for all users, Use of delegates, and OOP Principles',
      'Must be written in JavaScript without a database',
      'Only 1 single Form allowed in the entire project',
      'Must use a Monolithic MS Access file only'
    ],
    correctIndex: 0,
    explanation: { en: 'Slide 25 Requirements box lists: At least 2 types of User, One Complete Repository, Database Connection, Search Option for all users, Use of delegates, OOP Principles, Database CRUD operations, and All Forms MUST be connected.', bn: 'স্লাইড ২৫-এ স্পষ্ট রিকোয়ারমেন্ট আছে: কমপক্ষে ২ ধরনের ইউজার, Search, CRUD, Database Connection, Delegates, OOP Principles এবং সব ফর্ম কানেক্টেড থাকতে হবে।' }
  }
];

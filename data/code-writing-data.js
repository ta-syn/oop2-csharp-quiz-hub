/* ============================================================
   OOP2 C# — Code Writing Practice Bank (12 Exercises)
   Beginner, Intermediate & Advanced across all 4 lecture decks
   ============================================================ */

window.CODE_WRITING_DATA = [
  {
    id: 'cw-01', week: 'Week 06', topic: 'Abstraction & Abstract Class', difficulty: 'Beginner',
    title: { en: 'Abstract Shape Hierarchy with Overridden Area', bn: 'Abstract Shape ক্লাস এবং Area ওভাররাইড' },
    statement: {
      en: 'Create an abstract class `Shape` with an abstract method `double GetArea()` and a concrete method `Display()` that prints `"Area: " + GetArea()`. Derive a `Circle` class with radius `r = 7` (use `3.14 * r * r`), instantiate it via a `Shape` reference in `Main`, and call `Display()`.',
      bn: 'একটি `abstract class Shape` তৈরি করুন যাতে একটি `abstract double GetArea()` মেথড এবং একটি সাধারণ `Display()` মেথড থাকবে যা `"Area: " + GetArea()` প্রিন্ট করবে। `Circle` সাবক্লাস বানিয়ে `r = 7` দিয়ে `GetArea()` ওভাররাইড করুন এবং `Main`-এ `Shape` রেফারেন্স দিয়ে `Display()` কল করুন।'
    },
    requirements: [
      'Declare `abstract class Shape` (must not be instantiated directly).',
      'Declare `public abstract double GetArea();` inside `Shape`.',
      'Inherit `class Circle : Shape` and implement `public override double GetArea()`.',
      'Call `Display()` from `Main` using a `Shape` reference pointing to `new Circle()`.'
    ],
    expectedBehavior: 'Prints: Area: 153.86',
    requiredKeywords: ['abstract class', 'override', 'GetArea', 'new Circle'],
    starterCode: `using System;

// Write your abstract class Shape and derived class Circle here

class Program
{
    static void Main(string[] args)
    {
        // Instantiate Circle via Shape reference and call Display()
    }
}`,
    hints: [
      'Start with `abstract class Shape` and declare `public abstract double GetArea();` without curly braces.',
      'In `class Circle : Shape`, use `public override double GetArea() { return 3.14 * r * r; }`.',
      'In `Main`, write `Shape s = new Circle(); s.Display();` — remember `new Shape()` is illegal!'
    ],
    solution: `using System;

abstract class Shape
{
    public abstract double GetArea();

    public void Display()
    {
        Console.WriteLine("Area: " + GetArea());
    }
}

class Circle : Shape
{
    public double r = 7;

    public override double GetArea()
    {
        return 3.14 * r * r;
    }
}

class Program
{
    static void Main(string[] args)
    {
        Shape s = new Circle();
        s.Display();
    }
}`,
    walkthrough: [
      { line: 'abstract class Shape', en: 'Defines an abstract base class that enforces the GetArea() hierarchy.', bn: 'একটি abstract বেস ক্লাস যা সব সাবক্লাসে GetArea() বাধ্যতামূলক করে।' },
      { line: 'public override double GetArea()', en: 'Implements the abstract method for Circle (3.14 * 7 * 7 = 153.86).', bn: 'Circle-এর জন্য abstract মেথড ইমপ্লিমেন্ট করে (153.86)।' },
      { line: 'Shape s = new Circle();', en: 'Uses polymorphic base reference since Shape itself cannot be instantiated.', bn: 'Shape-এর সরাসরি অবজেক্ট বানানো যায় না, তাই Circle অবজেক্ট ধরেছে।' }
    ],
    relatedLesson: 'w06-abstraction'
  },
  {
    id: 'cw-02', week: 'Week 06', topic: 'Nullable Types (HasValue & GetValueOrDefault)', difficulty: 'Beginner',
    title: { en: 'Safe Nullable Bonus Calculator', bn: 'নিরাপদ Nullable বোনাস ক্যালকুলেটর' },
    statement: {
      en: 'Declare `Nullable<int> bonus = null;`. Check `bonus.HasValue`: if true print `bonus.Value`, else print `"No Bonus"`. Then print `bonus.GetValueOrDefault()` safely without throwing `InvalidOperationException`.',
      bn: '`Nullable<int> bonus = null;` ডিক্লেয়ার করুন। `bonus.HasValue` চেক করে মান থাকলে `bonus.Value`, নাহলে `"No Bonus"` প্রিন্ট করুন। এরপর নিরাপদে `bonus.GetValueOrDefault()` প্রিন্ট করুন।'
    },
    requirements: [
      'Use `Nullable<int>` initialized to `null`.',
      'Check `bonus.HasValue` before reading `bonus.Value`.',
      'Print `bonus.GetValueOrDefault()` so the program never throws `InvalidOperationException`.'
    ],
    expectedBehavior: 'Prints:\nNo Bonus\n0',
    requiredKeywords: ['Nullable<int>', 'HasValue', 'GetValueOrDefault'],
    starterCode: `using System;

class Program
{
    static void Main(string[] args)
    {
        // Declare Nullable<int> bonus = null; and check HasValue
    }
}`,
    hints: [
      'Declare `Nullable<int> bonus = null;` inside `Main`.',
      'Use `if (bonus.HasValue) Console.WriteLine(bonus.Value); else Console.WriteLine("No Bonus");`.',
      'Finally add `Console.WriteLine(bonus.GetValueOrDefault());`.'
    ],
    solution: `using System;

class Program
{
    static void Main(string[] args)
    {
        Nullable<int> bonus = null;

        if (bonus.HasValue)
            Console.WriteLine(bonus.Value);
        else
            Console.WriteLine("No Bonus");

        Console.WriteLine(bonus.GetValueOrDefault());
    }
}`,
    walkthrough: [
      { line: 'Nullable<int> bonus = null;', en: 'Allows storing null in an int value type (C# 2.0+).', bn: 'int value type-এ null রাখার অনুমতি দেয়।' },
      { line: 'if (bonus.HasValue)', en: 'Prevents InvalidOperationException by checking before reading .Value.', bn: '.Value পড়ার আগে HasValue চেক করে ক্র্যাশ এড়ায়।' },
      { line: 'bonus.GetValueOrDefault()', en: 'Returns 0 safely because bonus is null.', bn: 'bonus null হওয়ায় নিরাপদে 0 রিটার্ন করে।' }
    ],
    relatedLesson: 'w06-nullable-basics'
  },
  {
    id: 'cw-03', week: 'Week 06', topic: 'Nullable Shorthand (?) & ?? Operator', difficulty: 'Intermediate',
    title: { en: 'Null-Coalescing (??) Default Score Assignment', bn: 'Null-Coalescing (??) দিয়ে ডিফল্ট স্কোর সেট করা' },
    statement: {
      en: 'Using shorthand syntax, declare `int? quiz1 = null;` and `int? quiz2 = 18;`. Convert both to non-nullable `int` variables `s1` and `s2` using the `??` operator with a default fallback of `10`, then print `s1 + s2`.',
      bn: 'শর্টহ্যান্ড সিনট্যাক্সে `int? quiz1 = null;` এবং `int? quiz2 = 18;` ডিক্লেয়ার করুন। `??` অপারেটর ও ডিফল্ট মান `10` ব্যবহার করে দুটিকে সাধারণ `int` (`s1`, `s2`)-এ রূপান্তর করুন এবং `s1 + s2` প্রিন্ট করুন।'
    },
    requirements: [
      'Use `int?` shorthand syntax.',
      'Use the `??` null-coalescing operator for both conversions.',
      'Print the exact sum (`28`).'
    ],
    expectedBehavior: 'Prints: 28',
    requiredKeywords: ['int?', '??', 'Console.WriteLine'],
    starterCode: `using System;

class Program
{
    static void Main(string[] args)
    {
        // Use int? and ?? operator
    }
}`,
    hints: [
      'Write `int? quiz1 = null;` and `int? quiz2 = 18;`.',
      'Write `int s1 = quiz1 ?? 10;` and `int s2 = quiz2 ?? 10;`.',
      'Print `Console.WriteLine(s1 + s2);` -> 10 + 18 = 28.'
    ],
    solution: `using System;

class Program
{
    static void Main(string[] args)
    {
        int? quiz1 = null;
        int? quiz2 = 18;

        int s1 = quiz1 ?? 10;
        int s2 = quiz2 ?? 10;

        Console.WriteLine(s1 + s2);
    }
}`,
    walkthrough: [
      { line: 'int s1 = quiz1 ?? 10;', en: 'quiz1 is null, so ?? assigns fallback 10 to s1.', bn: 'quiz1 null হওয়ায় s1-এ 10 বসে।' },
      { line: 'int s2 = quiz2 ?? 10;', en: 'quiz2 is 18, so ?? keeps 18.', bn: 'quiz2-এর মান 18 থাকায় 18-ই থাকে।' },
      { line: 'Console.WriteLine(s1 + s2);', en: 'Outputs 10 + 18 = 28.', bn: '10 + 18 = 28 প্রিন্ট করে।' }
    ],
    relatedLesson: 'w06-nullable-operators'
  },
  {
    id: 'cw-04', week: 'Week 06', topic: 'var vs dynamic', difficulty: 'Intermediate',
    title: { en: 'Demonstrate var Anonymous Type & dynamic Reassignment', bn: 'var Anonymous Type এবং dynamic টাইপ পরিবর্তন' },
    statement: {
      en: 'Inside `Main`, create an anonymous object `var course = new { Code = "CSC 2210", Title = "OOP2" };` and print its `Code`. Then declare `dynamic val;` without initializing, assign `100`, print its type name, reassign `"C# 4.0"`, and print its new type name.',
      bn: '`Main`-এর ভেতরে `var` দিয়ে একটি anonymous অবজেক্ট বানিয়ে তার `Code` প্রিন্ট করুন। এরপর মান না দিয়ে `dynamic val;` ডিক্লেয়ার করে প্রথমে `100` ও পরে `"C# 4.0"` অ্যাসাইন করে প্রতিবার তার `GetType().Name` প্রিন্ট করুন।'
    },
    requirements: [
      'Use `var` with an anonymous type `new { ... }`.',
      'Declare `dynamic val;` uninitialized, then assign an `int` and a `string`.',
      'Print `val.GetType().Name` after each assignment.'
    ],
    expectedBehavior: 'Prints:\nCSC 2210\nInt32\nString',
    requiredKeywords: ['var', 'new {', 'dynamic', 'GetType'],
    starterCode: `using System;

class Program
{
    static void Main(string[] args)
    {
        // 1. Anonymous type with var
        // 2. Uninitialized dynamic variable reassigned twice
    }
}`,
    hints: [
      'Anonymous type: `var course = new { Code = "CSC 2210", Title = "OOP2" };`.',
      'Uninitialized dynamic is legal: `dynamic val; val = 100;`.',
      'Call `Console.WriteLine(val.GetType().Name);` after each assignment.'
    ],
    solution: `using System;

class Program
{
    static void Main(string[] args)
    {
        var course = new { Code = "CSC 2210", Title = "OOP2" };
        Console.WriteLine(course.Code);

        dynamic val;
        val = 100;
        Console.WriteLine(val.GetType().Name);

        val = "C# 4.0";
        Console.WriteLine(val.GetType().Name);
    }
}`,
    walkthrough: [
      { line: 'var course = new { Code = "CSC 2210", Title = "OOP2" };', en: 'var is required to store and access properties of an anonymous type.', bn: 'Anonymous type-এর প্রোপার্টি অ্যাক্সেস করতে var বাধ্যতামূলক।' },
      { line: 'dynamic val; val = 100;', en: 'dynamic compiles without immediate initialization and resolves to Int32 at runtime.', bn: 'dynamic মান ছাড়াই কম্পাইল হয় এবং রানটাইমে Int32 হয়।' },
      { line: 'val = "C# 4.0";', en: 'Changes runtime type from Int32 to String cleanly.', bn: 'রানটাইমে টাইপ বদলে String হয়ে যায়।' }
    ],
    relatedLesson: 'w06-dynamic-and-comparison'
  },
  {
    id: 'cw-05', week: 'Week 10-11', topic: 'WinForms Events', difficulty: 'Beginner',
    title: { en: 'Live Form Title Sync & Button MessageBox Handler', bn: 'লাইভ ফর্ম টাইটেল ও বাটন MessageBox ইভেন্ট হ্যান্ডলার' },
    statement: {
      en: 'Write two WinForms event handlers matching Week 10-11 Slides 10–11: (1) `textBox1_TextChanged` that sets the Form\'s title (`this.Text`) to `textBox1.Text`, and (2) `button1_Click` that displays `textBox1.Text` in a `MessageBox`.',
      bn: 'Week 10-11 স্লাইড ১০–১১ অনুযায়ী দুটি WinForms ইভেন্ট হ্যান্ডলার লিখুন: (১) `textBox1_TextChanged` যা ফর্মের টাইটেল (`this.Text`) আপডেট করবে, এবং (২) `button1_Click` যা `MessageBox.Show`-এ `textBox1.Text` দেখাবে।'
    },
    requirements: [
      'Use exact `(object sender, EventArgs e)` signature for both handlers.',
      'Assign `this.Text = textBox1.Text;` inside `textBox1_TextChanged`.',
      'Call `MessageBox.Show(textBox1.Text);` inside `button1_Click`.'
    ],
    expectedBehavior: 'Typing updates Form title; clicking button1 opens MessageBox with textBox1 content.',
    requiredKeywords: ['textBox1_TextChanged', 'this.Text', 'button1_Click', 'MessageBox.Show'],
    starterCode: `using System;
using System.Windows.Forms;

public partial class Form1 : Form
{
    // Write textBox1_TextChanged and button1_Click here
}`,
    hints: [
      'Handler signature: `private void textBox1_TextChanged(object sender, EventArgs e)`.',
      'Inside TextChanged: `this.Text = textBox1.Text;`.',
      'Inside button1_Click: `MessageBox.Show(textBox1.Text);`.'
    ],
    solution: `using System;
using System.Windows.Forms;

public partial class Form1 : Form
{
    private void textBox1_TextChanged(object sender, EventArgs e)
    {
        this.Text = textBox1.Text;
    }

    private void button1_Click(object sender, EventArgs e)
    {
        MessageBox.Show(textBox1.Text);
    }
}`,
    walkthrough: [
      { line: 'this.Text = textBox1.Text;', en: 'Syncs the Form window title bar on every keystroke.', bn: 'প্রতিটি টাইপে ফর্মের টাইটেল বার আপডেট করে।' },
      { line: 'MessageBox.Show(textBox1.Text);', en: 'Shows the entered text in a popup dialog on button click.', bn: 'বাটন ক্লিকে পপআপ বক্সে লেখাটি দেখায়।' }
    ],
    relatedLesson: 'w10-events'
  },
  {
    id: 'cw-06', week: 'Week 10-11', topic: 'ComboBox, Panel & Timer Controls', difficulty: 'Intermediate',
    title: { en: 'Populate ComboBox, Hide Panel & Increment Timer Label', bn: 'ComboBox পূরণ, Panel লুকানো এবং Timer কাউন্টার' },
    statement: {
      en: 'Write WinForms code snippets that: (1) add `"OOP1"`, `"OOP2"`, `"Database"` to `comboBox1` and select `"OOP2"` using `FindStringExact`; (2) hide `panel1` on button click; (3) increment `count` inside `timer1_Tick` and update `label3.Text`.',
      bn: 'WinForms কোড লিখুন যাতে: (১) `comboBox1`-এ `"OOP1"`, `"OOP2"`, `"Database"` যোগ করে `FindStringExact` দিয়ে `"OOP2"` সিলেক্ট হয়; (২) বাটন ক্লিকে `panel1` লুকানো হয়; (৩) `timer1_Tick`-এ `count` বাড়িয়ে `label3.Text`-এ দেখানো হয়।'
    },
    requirements: [
      'Use `comboBox1.Items.Add(...)` and `comboBox1.SelectedIndex = comboBox1.FindStringExact("OOP2");`.',
      'Set `panel1.Visible = false;`.',
      'Increment `count++` and assign `label3.Text = count.ToString();`.'
    ],
    expectedBehavior: 'ComboBox selects "OOP2", panel1 hides, and label3 increments on every Timer tick.',
    requiredKeywords: ['Items.Add', 'FindStringExact', 'Visible = false', 'ToString()'],
    starterCode: `using System;
using System.Windows.Forms;

public partial class Form1 : Form
{
    int count = 0;

    private void Form1_Load(object sender, EventArgs e)
    {
        // Populate comboBox1 and select "OOP2"
    }

    private void btnHide_Click(object sender, EventArgs e)
    {
        // Hide panel1
    }

    private void timer1_Tick(object sender, EventArgs e)
    {
        // Increment count and update label3.Text
    }
}`,
    hints: [
      'Use `comboBox1.Items.Add("OOP1");` etc., then `comboBox1.SelectedIndex = comboBox1.FindStringExact("OOP2");`.',
      'To hide a Panel: `panel1.Visible = false;`.',
      'Convert int to string for Label: `label3.Text = count.ToString();`.'
    ],
    solution: `using System;
using System.Windows.Forms;

public partial class Form1 : Form
{
    int count = 0;

    private void Form1_Load(object sender, EventArgs e)
    {
        comboBox1.Items.Add("OOP1");
        comboBox1.Items.Add("OOP2");
        comboBox1.Items.Add("Database");
        comboBox1.SelectedIndex = comboBox1.FindStringExact("OOP2");
    }

    private void btnHide_Click(object sender, EventArgs e)
    {
        panel1.Visible = false;
    }

    private void timer1_Tick(object sender, EventArgs e)
    {
        count++;
        label3.Text = count.ToString();
    }
}`,
    walkthrough: [
      { line: 'comboBox1.SelectedIndex = comboBox1.FindStringExact("OOP2");', en: 'Finds exact index (1) and selects "OOP2".', bn: '"OOP2"-এর সঠিক ইনডেক্স (1) খুঁজে সিলেক্ট করে।' },
      { line: 'panel1.Visible = false;', en: 'Hides panel1 and all controls nested inside it.', bn: 'panel1 ও এর ভেতরের সব কন্ট্রোল লুকিয়ে ফেলে।' },
      { line: 'label3.Text = count.ToString();', en: 'Converts integer count to string for the Label.', bn: 'int-কে string-এ রূপান্তর করে লেবেলে বসায়।' }
    ],
    relatedLesson: 'w10-advanced-controls'
  },
  {
    id: 'cw-07', week: 'Week 10-11', topic: 'Multiple Forms Communication', difficulty: 'Intermediate',
    title: { en: 'Pass Title & Welcome Message to a Second Form via Constructor', bn: 'Constructor দিয়ে দ্বিতীয় ফর্মে টাইটেল ও মেসেজ পাঠানো' },
    statement: {
      en: 'Implement `MyNewForm` (Slide 23) with a constructor taking `(string title, string txt)` that calls `InitializeComponent()`, sets `this.Text = title`, and sets `label1.Text = txt`. Also write the `Form1` button click code that opens `MyNewForm`.',
      bn: 'স্লাইড ২৩ অনুযায়ী `MyNewForm` ক্লাস লিখুন যার কনস্ট্রাক্টর `(string title, string txt)` নেবে, প্রথমে `InitializeComponent()` কল করবে, এবং `this.Text` ও `label1.Text` সেট করবে। সাথে `Form1` থেকে এটি ওপেন করার কোড লিখুন।'
    },
    requirements: [
      'Call `InitializeComponent();` BEFORE accessing `this.Text` or `label1.Text`.',
      'Assign `this.Text = title;` and `label1.Text = txt;`.',
      'Instantiate `new MyNewForm(...)` and call `.Show()` from Form1.'
    ],
    expectedBehavior: 'Clicking button in Form1 opens MyNewForm with custom title and label text.',
    requiredKeywords: ['InitializeComponent()', 'this.Text', 'label1.Text', '.Show()'],
    starterCode: `using System;
using System.Windows.Forms;

public partial class MyNewForm : Form
{
    // Write parameterized constructor here
}

// Form1 button click to launch MyNewForm:
// private void btnOpen_Click(object sender, EventArgs e) { ... }`,
    hints: [
      'Constructor name must match class name: `public MyNewForm(string title, string txt)`.',
      'First line inside constructor MUST be `InitializeComponent();`.',
      'In Form1: `MyNewForm f2 = new MyNewForm(txtTitle.Text, txtMsg.Text); f2.Show();`.'
    ],
    solution: `using System;
using System.Windows.Forms;

public partial class MyNewForm : Form
{
    public MyNewForm(string title, string txt)
    {
        InitializeComponent();
        this.Text = title;
        label1.Text = txt;
    }
}

public partial class Form1 : Form
{
    private void btnOpen_Click(object sender, EventArgs e)
    {
        MyNewForm f2 = new MyNewForm(textBox1.Text, textBox2.Text);
        f2.Show();
    }
}`,
    walkthrough: [
      { line: 'InitializeComponent();', en: 'Initializes label1 so setting label1.Text will not throw NullReferenceException.', bn: 'label1 তৈরি করে যাতে NullReferenceException না হয়।' },
      { line: 'MyNewForm f2 = new MyNewForm(textBox1.Text, textBox2.Text); f2.Show();', en: 'Passes values from Form1 to Form2 and displays it.', bn: 'Form1 থেকে মান পাঠিয়ে দ্বিতীয় ফর্মটি প্রদর্শন করে।' }
    ],
    relatedLesson: 'w10-user-events-controls-multiforms'
  },
  {
    id: 'cw-08', week: 'Week 12', topic: 'ADO.NET Connection & DataSet Fill', difficulty: 'Intermediate',
    title: { en: 'Load Person Table into DataSet via SqlDataAdapter', bn: 'SqlDataAdapter দিয়ে DataSet-এ Person টেবিল লোড করা' },
    statement: {
      en: 'Write the complete Week 12 Slide 12 ADO.NET code to select all rows from `person`: create `SqlConnection`, open it, create `SqlCommand` and `SqlDataAdapter`, fill a `DataSet ds`, and close the connection.',
      bn: 'Week 12 স্লাইড ১২ অনুযায়ী `person` টেবিল থেকে সব রো আনার ADO.NET কোড লিখুন: `SqlConnection` তৈরি ও `Open()`, `SqlCommand`, `SqlDataAdapter`, `DataSet ds`-এ `Fill(ds)` এবং শেষে `Close()`।'
    },
    requirements: [
      'Import `System.Data` and `System.Data.SqlClient`.',
      'Follow exact sequence: `SqlConnection` -> `Open()` -> `SqlCommand` -> `SqlDataAdapter` -> `DataSet` -> `Fill(ds)` -> `Close()`.',
      'Use SQL query `select * from person;`.'
    ],
    expectedBehavior: 'Loads all rows from person table into DataSet ds and closes connection cleanly.',
    requiredKeywords: ['SqlConnection', 'Open()', 'SqlCommand', 'SqlDataAdapter', 'DataSet', 'Fill', 'Close()'],
    starterCode: `using System;
using System.Data;
using System.Data.SqlClient;

class PersonLoader
{
    public DataSet LoadPersons()
    {
        // Write Slide 12 ADO.NET connection & fill sequence here
    }
}`,
    hints: [
      'Create `SqlConnection sqlcon = new SqlConnection(@"..."); sqlcon.Open();`.',
      'Create `SqlCommand sqlcom = new SqlCommand(sql, sqlcon);` and `SqlDataAdapter sda = new SqlDataAdapter(sqlcom);`.',
      'Create `DataSet ds = new DataSet(); sda.Fill(ds); sqlcon.Close(); return ds;`.'
    ],
    solution: `using System;
using System.Data;
using System.Data.SqlClient;

class PersonLoader
{
    public DataSet LoadPersons()
    {
        string sql = @"select * from person;";
        SqlConnection sqlcon = new SqlConnection(@"Data Source=.;Initial Catalog=OOP2DB;Integrated Security=True");
        sqlcon.Open();

        SqlCommand sqlcom = new SqlCommand(sql, sqlcon);
        SqlDataAdapter sda = new SqlDataAdapter(sqlcom);
        DataSet ds = new DataSet();
        sda.Fill(ds);

        sqlcon.Close();
        return ds;
    }
}`,
    walkthrough: [
      { line: 'sqlcon.Open();', en: 'Opens the connection to SQL Server.', bn: 'SQL Server-এর সাথে কানেকশন ওপেন করে।' },
      { line: 'sda.Fill(ds);', en: 'Executes the command via SqlDataAdapter and fills disconnected DataSet ds.', bn: 'ডাটাবেজের রো গুলো DataSet ds-এ ভরে নেয়।' },
      { line: 'sqlcon.Close();', en: 'Closes the connection immediately after filling.', bn: 'কাজ শেষে কানেকশন ক্লোজ করে দেয়।' }
    ],
    relatedLesson: 'w12-adonet-crud'
  },
  {
    id: 'cw-09', week: 'Week 12', topic: 'ADO.NET Command Methods', difficulty: 'Intermediate',
    title: { en: 'ExecuteScalar Row Count & ExecuteNonQuery Delete', bn: 'ExecuteScalar দিয়ে রো গোনা ও ExecuteNonQuery দিয়ে ডিলিট' },
    statement: {
      en: 'Write a method `GetTotalPersons(SqlConnection con)` using `ExecuteScalar()` to return `SELECT COUNT(*) FROM person`, and a method `DeletePerson(SqlConnection con, int id)` using `ExecuteNonQuery()` to delete a row by id.',
      bn: '`ExecuteScalar()` ব্যবহার করে `GetTotalPersons` মেথড (মোট রো সংখ্যা রিটার্ন করবে) এবং `ExecuteNonQuery()` ব্যবহার করে `DeletePerson` মেথড (নির্দিষ্ট id ডিলিট করবে) লিখুন।'
    },
    requirements: [
      'Use `ExecuteScalar()` for `SELECT COUNT(*) FROM person`.',
      'Use `ExecuteNonQuery()` for `DELETE FROM person WHERE id = ...`.',
      'Return `int` values from both methods.'
    ],
    expectedBehavior: 'Returns integer count from ExecuteScalar and affected rows from ExecuteNonQuery.',
    requiredKeywords: ['ExecuteScalar', 'ExecuteNonQuery', 'COUNT(*)', 'DELETE FROM'],
    starterCode: `using System;
using System.Data.SqlClient;

class PersonCommands
{
    public int GetTotalPersons(SqlConnection con)
    {
        // Use ExecuteScalar
    }

    public int DeletePerson(SqlConnection con, int id)
    {
        // Use ExecuteNonQuery
    }
}`,
    hints: [
      'Cast `ExecuteScalar()` to int: `return Convert.ToInt32(cmd.ExecuteScalar());`.',
      'For DELETE: `SqlCommand cmd = new SqlCommand("DELETE FROM person WHERE id = " + id, con);`.',
      'Call `return cmd.ExecuteNonQuery();`.'
    ],
    solution: `using System;
using System.Data.SqlClient;

class PersonCommands
{
    public int GetTotalPersons(SqlConnection con)
    {
        SqlCommand cmd = new SqlCommand("SELECT COUNT(*) FROM person", con);
        return Convert.ToInt32(cmd.ExecuteScalar());
    }

    public int DeletePerson(SqlConnection con, int id)
    {
        SqlCommand cmd = new SqlCommand("DELETE FROM person WHERE id = " + id, con);
        return cmd.ExecuteNonQuery();
    }
}`,
    walkthrough: [
      { line: 'cmd.ExecuteScalar()', en: 'Returns the single calculated count value.', bn: 'একটি মাত্র গণনাকৃত মান (মোট রো) রিটার্ন করে।' },
      { line: 'cmd.ExecuteNonQuery()', en: 'Executes the DELETE command and returns how many rows were removed.', bn: 'DELETE কুয়েরি চালিয়ে কতটি রো মুছেছে তা রিটার্ন করে।' }
    ],
    relatedLesson: 'w12-adonet-classes'
  },
  {
    id: 'cw-10', week: 'Week 12', topic: 'WinForms CRUD & GridView Binding', difficulty: 'Advanced',
    title: { en: 'Bind DataGridView & Perform INSERT / DELETE with DataAccess', bn: 'DataGridView বাইন্ডিং এবং INSERT / DELETE অপারেশন' },
    statement: {
      en: 'Following Week 12 Slides 14–16, write `PopulateGridView(string sql = "select * from table;")` setting `AutoGenerateColumns = false` and `DataSource = dt`, plus an `InsertRecord()` method using `this.Da.ExecuteUpdateQuery(query)`.',
      bn: 'Week 12 স্লাইড ১৪–১৬ অনুযায়ী `PopulateGridView` মেথড (`AutoGenerateColumns = false`, `DataSource = dt`) এবং `this.Da.ExecuteUpdateQuery(query)` ব্যবহার করে একটি `InsertRecord()` মেথড লিখুন।'
    },
    requirements: [
      'Use default parameter `string sql = "select * from table;"`.',
      'Set `this.dgvMain.AutoGenerateColumns = false;` and `this.dgvMain.DataSource = dt;`.',
      'Write a valid `insert into table values(...)` query and call `this.Da.ExecuteUpdateQuery(query)`.'
    ],
    expectedBehavior: 'Populates dgvMain without duplicate auto-columns and inserts a record returning affected count.',
    requiredKeywords: ['AutoGenerateColumns = false', 'DataSource', 'insert into', 'ExecuteUpdateQuery'],
    starterCode: `private void PopulateGridView(string sql = "select * from table;")
{
    // Bind dgvMain using this.Da.ExecuteQuery(sql)
}

private void InsertRecord()
{
    // Build insert query and call this.Da.ExecuteUpdateQuery(query)
}`,
    hints: [
      'Inside PopulateGridView: `var dt = this.Da.ExecuteQuery(sql);`.',
      'Set `this.dgvMain.AutoGenerateColumns = false; this.dgvMain.DataSource = dt;`.',
      'For INSERT: wrap string fields in single quotes and call `int count = this.Da.ExecuteUpdateQuery(query);`.'
    ],
    solution: `private void PopulateGridView(string sql = "select * from table;")
{
    var dt = this.Da.ExecuteQuery(sql);
    this.dgvMain.AutoGenerateColumns = false;
    this.dgvMain.DataSource = dt;
}

private void InsertRecord()
{
    string query = @"insert into table values('" + this.txtId.Text + "','" + this.txtTitle.Text + "'," + this.txtVal1.Text + ");";
    int count = this.Da.ExecuteUpdateQuery(query);
    if (count == 1)
        MessageBox.Show("Inserted successfully!");
    this.PopulateGridView();
}`,
    walkthrough: [
      { line: 'this.dgvMain.AutoGenerateColumns = false;', en: 'Keeps designer-defined columns cleanly aligned.', bn: 'ডিজাইনারের কলামগুলো অক্ষত রাখে।' },
      { line: 'int count = this.Da.ExecuteUpdateQuery(query);', en: 'Runs INSERT and refreshes the grid with PopulateGridView().', bn: 'INSERT চালিয়ে সাথে সাথে গ্রিড রিফ্রেশ করে।' }
    ],
    relatedLesson: 'w12-adonet-crud'
  },
  {
    id: 'cw-11', week: 'Week 13', topic: 'Layered Architecture (DAL + BLL)', difficulty: 'Advanced',
    title: { en: 'Build a Clean 3-Layer Flow (Entity, DAL, BLL)', bn: 'পরিচ্ছন্ন ৩-লেয়ার কোড (Entity, DAL, BLL)' },
    statement: {
      en: 'Design three classes in separate namespaces (`DataAccessLayer`, `BusinessLogicLayer`, `PresentationLayer`) for a `Product` (Id, Name, Price). `BusinessLogicLayer` must validate that `Price > 0` before calling `DataAccessLayer.Save(p)`. `PresentationLayer` must ONLY call `BusinessLogicLayer`.',
      bn: 'তিনটি আলাদা namespace (`DataAccessLayer`, `BusinessLogicLayer`, `PresentationLayer`)-এ `Product` (Id, Name, Price)-এর কোড লিখুন। `BusinessLogicLayer` অবশ্যই `Price > 0` যাচাই করে `DataAccessLayer.Save(p)` কল করবে এবং `PresentationLayer` শুধু `BusinessLogicLayer` কল করবে।'
    },
    requirements: [
      'Define `Product` entity class in `DataAccessLayer`.',
      'Validate `Price > 0` inside `BusinessLogicLayer` (not in DAL or Presentation).',
      'Presentation calls BLL only—never DAL directly.'
    ],
    expectedBehavior: 'Rejects Price <= 0 in BLL; saves valid Product through BLL -> DAL.',
    requiredKeywords: ['namespace DataAccessLayer', 'namespace BusinessLogicLayer', 'Price', 'Save'],
    starterCode: `using System;

namespace DataAccessLayer
{
    // Define Product entity and ProductDAL
}

namespace BusinessLogicLayer
{
    // Define ProductBLL with Price > 0 validation
}`,
    hints: [
      'In `DataAccessLayer`, define `public class Product { public int Id; public string Name; public double Price; }` and `ProductDAL.Save(Product p)`.',
      'In `BusinessLogicLayer`, add `using DataAccessLayer;` and validate `if (p.Price <= 0) return false;`.',
      'Call `return dal.Save(p);` if valid.'
    ],
    solution: `using System;

namespace DataAccessLayer
{
    public class Product
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public double Price { get; set; }
    }

    public class ProductDAL
    {
        public bool Save(Product p)
        {
            Console.WriteLine("DAL saved: " + p.Name);
            return true;
        }
    }
}

namespace BusinessLogicLayer
{
    using DataAccessLayer;

    public class ProductBLL
    {
        private ProductDAL dal = new ProductDAL();

        public bool AddProduct(Product p)
        {
            if (p.Price <= 0) return false;
            return dal.Save(p);
        }
    }
}`,
    walkthrough: [
      { line: 'namespace DataAccessLayer', en: 'Holds Entity (`Product`) and DB access (`ProductDAL`).', bn: 'এন্টিটি ও ডাটাবেজ অ্যাক্সেস আলাদা রাখে।' },
      { line: 'if (p.Price <= 0) return false;', en: 'Enforces business validation strictly inside BLL.', bn: 'বিজনেস ভ্যালিডেশন নিয়ম BLL-এর ভেতরে প্রয়োগ করে।' }
    ],
    relatedLesson: 'w13-four-layers-and-pros-cons'
  },
  {
    id: 'cw-12', week: 'Week 13', topic: 'Service Layer & Cross-Layer Helpers', difficulty: 'Advanced',
    title: { en: 'Shared ServiceLayer Helper Referenced by All Layers', bn: 'সব লেয়ারে ব্যবহারযোগ্য ServiceLayer হেল্পার ক্লাস' },
    statement: {
      en: 'Following Week 13 Slide 23, create a `ServiceLayer` namespace containing a `ResponseHelper` class with a method `FormatMessage(string layer, string msg)` that returns `"[layer] msg"`. Use it from both `BusinessLogicLayer` and `PresentationLayer`.',
      bn: 'Week 13 স্লাইড ২৩ অনুযায়ী `ServiceLayer` নেমস্পেসে `ResponseHelper` ক্লাস তৈরি করুন যাতে `FormatMessage(string layer, string msg)` মেথড থাকবে, এবং এটি `BusinessLogicLayer` ও `PresentationLayer` থেকে কল করুন।'
    },
    requirements: [
      'Create `namespace ServiceLayer` with `public class ResponseHelper`.',
      'Reference `ServiceLayer` from both `BusinessLogicLayer` and `PresentationLayer`.',
      'Return formatted string `"[layer] msg"`.'
    ],
    expectedBehavior: 'Outputs formatted messages from ServiceLayer across both BLL and Presentation.',
    requiredKeywords: ['namespace ServiceLayer', 'ResponseHelper', 'FormatMessage', 'using ServiceLayer'],
    starterCode: `using System;

namespace ServiceLayer
{
    // Define ResponseHelper with FormatMessage(string layer, string msg)
}

namespace BusinessLogicLayer
{
    // Use ServiceLayer.ResponseHelper
}`,
    hints: [
      'In `ServiceLayer`: `public static string FormatMessage(string layer, string msg) => $"[{layer}] {msg}";`.',
      'In `BusinessLogicLayer`: add `using ServiceLayer;` and call `ResponseHelper.FormatMessage("BLL", "Validated");`.',
      'In `PresentationLayer`: add `using ServiceLayer;` as well.'
    ],
    solution: `using System;

namespace ServiceLayer
{
    public class ResponseHelper
    {
        public static string FormatMessage(string layer, string msg)
        {
            return "[" + layer + "] " + msg;
        }
    }
}

namespace BusinessLogicLayer
{
    using ServiceLayer;

    public class OrderBLL
    {
        public string Confirm()
        {
            return ResponseHelper.FormatMessage("BLL", "Order Validated");
        }
    }
}

namespace PresentationLayer
{
    using BusinessLogicLayer;
    using ServiceLayer;

    class Program
    {
        static void Main()
        {
            var bll = new OrderBLL();
            Console.WriteLine(bll.Confirm());
            Console.WriteLine(ResponseHelper.FormatMessage("UI", "Done"));
        }
    }
}`,
    walkthrough: [
      { line: 'namespace ServiceLayer', en: 'Acts as the shared communication & helper layer referenced by all other layers.', bn: 'সব লেয়ারের কমন হেল্পার ও কমিউনিকেশন লেয়ার হিসেবে কাজ করে।' },
      { line: 'ResponseHelper.FormatMessage(...)', en: 'Provides consistent message/error formatting across BLL and UI.', bn: 'BLL ও UI-তে একই ফরম্যাটে মেসেজ তৈরি করে।' }
    ],
    relatedLesson: 'w13-vs-setup-and-project'
  }
];

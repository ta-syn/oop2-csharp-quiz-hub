/* ============================================================
   OOP2 C# — Error Tracing Lab Bank (12 Verified Exercises)
   Clickable line bug-finding + verified corrections across all 4 weeks
   ============================================================ */

window.ERROR_TRACING_DATA = [
  {
    id: 'et-01', week: 'Week 06', category: 'Compilation Error', difficulty: 'Easy',
    title: { en: 'Instantiating an Abstract Class Directly', bn: 'সরাসরি Abstract Class-এর অবজেক্ট তৈরি করা' },
    code: `using System;

abstract class Vehicle
{
    public void Start() { Console.WriteLine("Started"); }
}

class Program
{
    static void Main()
    {
        Vehicle v = new Vehicle();
        v.Start();
    }
}`,
    bugLine: 12,
    hint: { en: 'Check Week 06 Slide 4: Can an abstract class be instantiated with `new`?', bn: 'Week 06 স্লাইড ৪ মনে করুন: abstract ক্লাসের কি সরাসরি অবজেক্ট বানানো যায়?' },
    whyWrong: {
      en: 'Line 12 attempts `new Vehicle()`, which causes a compile-time error because an abstract class cannot be instantiated directly—it must be sub-classed (inherited) first.',
      bn: 'লাইন ১২-এ `new Vehicle()` লেখা হয়েছে, যা compile-time error দেয় কারণ abstract class সরাসরি instantiate করা যায় না—এটিকে অন্য ক্লাস দিয়ে inherit করতে হয়।'
    },
    correctedCode: `class Car : Vehicle { }

class Program
{
    static void Main()
    {
        Vehicle v = new Car();
        v.Start();
    }
}`,
    correctSyntax: 'Vehicle v = new Car(); // Instantiate a concrete subclass',
    avoidTip: { en: 'Never write `new AbstractClass()`. Always inherit into a concrete subclass and instantiate the subclass.', bn: 'কখনোই `new AbstractClass()` লিখবেন না; সবসময় সাবক্লাস বানিয়ে তার অবজেক্ট তৈরি করুন।' }
  },
  {
    id: 'et-02', week: 'Week 06', category: 'Runtime Exception', difficulty: 'Easy',
    title: { en: 'Accessing .Value on a Null Nullable<int>', bn: 'null থাকা Nullable<int>-এ .Value অ্যাক্সেস করা' },
    code: `using System;

class Program
{
    static void Main(string[] args)
    {
        Nullable<int> i = null;
        Console.WriteLine(i.Value);
    }
}`,
    bugLine: 8,
    hint: { en: 'Week 06 Slide 8 highlights this exact line with a red X!', bn: 'Week 06 স্লাইড ৮-এ লাল ক্রস দিয়ে এই লাইনটিই দেখানো আছে!' },
    whyWrong: {
      en: 'Line 8 accesses `i.Value` while `i` is `null`. This compiles, but throws a runtime `InvalidOperationException`.',
      bn: 'লাইন ৮-এ `i` null থাকা অবস্থায় `i.Value` কল করা হয়েছে, যা রানটাইমে `InvalidOperationException` থ্রো করে।'
    },
    correctedCode: `Nullable<int> i = null;
if (i.HasValue)
    Console.WriteLine(i.Value);
else
    Console.WriteLine(i.GetValueOrDefault());`,
    correctSyntax: 'if (i.HasValue) ... else Console.WriteLine(i.GetValueOrDefault());',
    avoidTip: { en: 'Always check `HasValue`, or use `GetValueOrDefault()` or the `??` operator before reading a nullable value.', bn: 'সবসময় `HasValue` চেক করুন অথবা `GetValueOrDefault()` / `??` ব্যবহার করুন।' }
  },
  {
    id: 'et-03', week: 'Week 06', category: 'Compilation Error', difficulty: 'Medium',
    title: { en: 'Nested Nullable Type Declaration', bn: 'নেস্টেড Nullable টাইপ ডিক্লেয়ার করা' },
    code: `using System;

class Program
{
    static void Main()
    {
        int? a = 10;
        Nullable<Nullable<int>> b = null;
        Console.WriteLine(a ?? 0);
    }
}`,
    bugLine: 8,
    hint: { en: 'Check Slide 12 ("Characteristics of Nullable Types")—are nested nullable types allowed?', bn: 'স্লাইড ১২ মনে করুন—নেস্টেড nullable কি অনুমোদিত?' },
    whyWrong: {
      en: 'Line 8 declares `Nullable<Nullable<int>> b = null;`. Nested nullable types are NOT allowed in C# and produce a compile-time error.',
      bn: 'লাইন ৮-এ `Nullable<Nullable<int>>` লেখা হয়েছে। C#-এ নেস্টেড nullable টাইপ অনুমোদিত নয় এবং compile-time error দেয়।'
    },
    correctedCode: `int? a = 10;
Nullable<int> b = null; // or int? b = null;
Console.WriteLine(a ?? 0);`,
    correctSyntax: 'Nullable<int> b = null; // Single-level nullable value type only',
    avoidTip: { en: 'Use a single `Nullable<T>` or `T?` on a non-nullable value type only.', bn: 'শুধুমাত্র এক স্তরের `Nullable<T>` বা `T?` ব্যবহার করুন।' }
  },
  {
    id: 'et-04', week: 'Week 06', category: 'Compilation Error', difficulty: 'Medium',
    title: { en: 'Illegal var Usage & Type Reassignment', bn: 'var-এর অবৈধ ব্যবহার ও টাইপ পরিবর্তন' },
    code: `using System;

class Program
{
    static void Main()
    {
        var obj1 = 1;
        obj1 = "I am a string";
        Console.WriteLine(obj1);
    }
}`,
    bugLine: 8,
    hint: { en: 'Slide 24 compares `var obj1 = 1;` vs `dynamic obj1 = 1;` when reassigned a string.', bn: 'স্লাইড ২৪-এ `var` বনাম `dynamic`-এ স্ট্রিং অ্যাসাইন করার পার্থক্যটি মনে করুন।' },
    whyWrong: {
      en: 'Line 7 locks `obj1` as `System.Int32` at compile time. Reassigning `"I am a string"` on Line 8 violates compile-time type safety and fails to compile.',
      bn: 'লাইন ৭-এ কম্পাইলার `obj1`-কে স্থায়ীভাবে `int` ধরে নিয়েছে, তাই লাইন ৮-এ স্ট্রিং অ্যাসাইন করলে compile-time error হয়।'
    },
    correctedCode: `dynamic obj1 = 1;
obj1 = "I am a string";
Console.WriteLine(obj1);`,
    correctSyntax: 'dynamic obj1 = 1; obj1 = "I am a string"; // Use dynamic if type must change',
    avoidTip: { en: 'Use `var` only when the variable keeps one fixed type; use `dynamic` only when runtime type switching is truly needed.', bn: 'ভেরিয়েবলের টাইপ স্থির থাকলে `var`, আর রানটাইমে টাইপ বদলাতে হলে `dynamic` ব্যবহার করুন।' }
  },
  {
    id: 'et-05', week: 'Week 10-11', category: 'Compilation Error', difficulty: 'Easy',
    title: { en: 'Passing Control Object Instead of .Text to MessageBox.Show', bn: 'MessageBox.Show-তে .Text না দিয়ে সরাসরি Control পাঠানো' },
    code: `private void button1_Click(object sender, EventArgs e)
{
    string msg = "Hello";
    MessageBox.Show(textBox1);
}`,
    bugLine: 4,
    hint: { en: 'MessageBox.Show expects a `string`, not a `TextBox` object!', bn: 'MessageBox.Show প্যারামিটার হিসেবে `string` চায়, `TextBox` অবজেক্ট নয়!' },
    whyWrong: {
      en: 'Line 4 passes the `textBox1` control object instead of its string property `textBox1.Text`, causing a compile-time argument type error.',
      bn: 'লাইন ৪-এ `textBox1.Text`-এর বদলে পুরো `textBox1` কন্ট্রোল অবজেক্ট দেওয়া হয়েছে, যা compile-time error দেয়।'
    },
    correctedCode: `private void button1_Click(object sender, EventArgs e)
{
    MessageBox.Show(textBox1.Text);
}`,
    correctSyntax: 'MessageBox.Show(textBox1.Text);',
    avoidTip: { en: 'Always access `.Text` when reading or writing display text on TextBox, Label, Button, or Form.', bn: 'TextBox, Label বা Form-এর লেখা পড়তে সবসময় `.Text` ব্যবহার করুন।' }
  },
  {
    id: 'et-06', week: 'Week 10-11', category: 'Compilation Error', difficulty: 'Medium',
    title: { en: 'Missing System.Diagnostics & Direct int Assignment to Label.Text', bn: 'Label.Text-এ সরাসরি int অ্যাসাইন করা' },
    code: `private int count = 0;

private void timer1_Tick(object sender, EventArgs e)
{
    count++;
    label3.Text = count;
}`,
    bugLine: 6,
    hint: { en: 'Look closely at Slide 17: `label3.Text` is a `string`, while `count` is an `int`!', bn: 'স্লাইড ১৭ দেখুন: `label3.Text` হলো `string`, কিন্তু `count` হলো `int`!' },
    whyWrong: {
      en: 'Line 6 assigns an `int` (`count`) directly to `label3.Text` (`string`). C# does not implicitly convert `int` to `string`.',
      bn: 'লাইন ৬-এ `int` ভেরিয়েবল `count`-কে সরাসরি `string` টাইপের `label3.Text`-এ বসানো হয়েছে, যা C#-এ compile error দেয়।'
    },
    correctedCode: `private void timer1_Tick(object sender, EventArgs e)
{
    count++;
    label3.Text = count.ToString();
}`,
    correctSyntax: 'label3.Text = count.ToString();',
    avoidTip: { en: 'Always call `.ToString()` when displaying numbers in WinForms `.Text` properties.', bn: 'সংখ্যাকে `.Text`-এ দেখাতে সবসময় `.ToString()` ব্যবহার করুন।' }
  },
  {
    id: 'et-07', week: 'Week 10-11', category: 'Runtime Exception', difficulty: 'Hard',
    title: { en: 'Accessing label1 Before InitializeComponent() in Form Constructor', bn: 'InitializeComponent()-এর আগে label1 অ্যাক্সেস করা' },
    code: `public partial class MyNewForm : Form
{
    public MyNewForm(string title, string txt)
    {
        label1.Text = txt;
        this.Text = title;
        InitializeComponent();
    }
}`,
    bugLine: 5,
    hint: { en: 'Compare the line order with Week 10-11 Slide 23!', bn: 'Week 10-11 স্লাইড ২৩-এর লাইনের ক্রমের সাথে মিলিয়ে দেখুন!' },
    whyWrong: {
      en: 'Line 5 sets `label1.Text = txt;` BEFORE `InitializeComponent();` has created `label1`. At runtime `label1` is still `null`, throwing a `NullReferenceException`!',
      bn: 'লাইন ৫-এ `InitializeComponent();` চলার আগেই `label1.Text` সেট করা হয়েছে। তখনো `label1` তৈরি না হওয়ায় রানটাইমে `NullReferenceException` হয়!'
    },
    correctedCode: `public partial class MyNewForm : Form
{
    public MyNewForm(string title, string txt)
    {
        InitializeComponent();
        this.Text = title;
        label1.Text = txt;
    }
}`,
    correctSyntax: 'InitializeComponent(); // ALWAYS first in every Form constructor',
    avoidTip: { en: 'Make `InitializeComponent();` the very first line of every WinForms constructor.', bn: 'প্রতিটি WinForms কনস্ট্রাক্টরের একদম প্রথম লাইনে `InitializeComponent();` রাখুন।' }
  },
  {
    id: 'et-08', week: 'Week 12', category: 'Wrong ADO.NET Method', difficulty: 'Easy',
    title: { en: 'Using ExecuteReader for a DELETE Command', bn: 'DELETE কুয়েরির জন্য ExecuteReader ব্যবহার করা' },
    code: `SqlCommand cmd = new SqlCommand("DELETE FROM person WHERE id = 5", sqlcon);
sqlcon.Open();
int count = cmd.ExecuteReader();
sqlcon.Close();`,
    bugLine: 3,
    hint: { en: 'Which Command method (Slide 9) executes INSERT, UPDATE, or DELETE and returns an `int`?', bn: 'স্লাইড ৯ অনুযায়ী INSERT, UPDATE, DELETE চালিয়ে `int` রিটার্ন করে কোন মেথড?' },
    whyWrong: {
      en: 'Line 3 calls `ExecuteReader()`, which returns a `SqlDataReader` for `SELECT` queries—not an `int`. For `DELETE`, you must call `ExecuteNonQuery()`.',
      bn: 'লাইন ৩-এ `ExecuteReader()` কল করা হয়েছে যা `SELECT`-এর জন্য এবং `SqlDataReader` রিটার্ন করে। `DELETE`-এর জন্য `ExecuteNonQuery()` দিতে হবে।'
    },
    correctedCode: `SqlCommand cmd = new SqlCommand("DELETE FROM person WHERE id = 5", sqlcon);
sqlcon.Open();
int count = cmd.ExecuteNonQuery();
sqlcon.Close();`,
    correctSyntax: 'int count = cmd.ExecuteNonQuery();',
    avoidTip: { en: 'SELECT rows -> ExecuteReader; INSERT/UPDATE/DELETE -> ExecuteNonQuery; Single value -> ExecuteScalar.', bn: 'SELECT -> ExecuteReader; INSERT/UPDATE/DELETE -> ExecuteNonQuery; একটি মান -> ExecuteScalar।' }
  },
  {
    id: 'et-09', week: 'Week 12', category: 'Runtime / Logical Error', difficulty: 'Medium',
    title: { en: 'Filling DataSet Before Creating SqlDataAdapter & Forgetting Close()', bn: 'Connection ওপেন না করে এবং ভুল অবজেক্টে Fill() কল করা' },
    code: `string sql = @"select * from person;";
SqlConnection sqlcon = new SqlConnection(@"Data Source=.;Initial Catalog=DB;Integrated Security=True");
SqlCommand sqlcom = new SqlCommand(sql, sqlcon);
DataSet ds = new DataSet();
sqlcom.Fill(ds);
sqlcon.Close();`,
    bugLine: 5,
    hint: { en: 'Does `SqlCommand` have a `Fill(ds)` method, or does `SqlDataAdapter`?', bn: '`Fill(ds)` মেথড কি `SqlCommand`-এর, নাকি `SqlDataAdapter`-এর?' },
    whyWrong: {
      en: 'Line 5 calls `sqlcom.Fill(ds)`—`SqlCommand` has NO `Fill()` method! You must pass `sqlcom` to a `SqlDataAdapter` and call `sda.Fill(ds)` (Slide 12).',
      bn: 'লাইন ৫-এ `sqlcom.Fill(ds)` লেখা হয়েছে, কিন্তু `SqlCommand`-এর `Fill()` মেথড নেই! `SqlDataAdapter` বানিয়ে `sda.Fill(ds)` কল করতে হবে।'
    },
    correctedCode: `string sql = @"select * from person;";
SqlConnection sqlcon = new SqlConnection(@"Data Source=.;Initial Catalog=DB;Integrated Security=True");
sqlcon.Open();
SqlCommand sqlcom = new SqlCommand(sql, sqlcon);
SqlDataAdapter sda = new SqlDataAdapter(sqlcom);
DataSet ds = new DataSet();
sda.Fill(ds);
sqlcon.Close();`,
    correctSyntax: 'SqlDataAdapter sda = new SqlDataAdapter(sqlcom); sda.Fill(ds);',
    avoidTip: { en: 'Remember: DataAdapter is the bridge that fills DataSet (`sda.Fill(ds)`).', bn: 'মনে রাখুন: `SqlDataAdapter` হলো সেই ব্রিজ যা `DataSet`-এ ডেটা `Fill()` করে।' }
  },
  {
    id: 'et-10', week: 'Week 12', category: 'SQL Logical Error', difficulty: 'Hard',
    title: { en: 'Missing WHERE Clause in SQL DELETE Query', bn: 'SQL DELETE কুয়েরিতে WHERE ক্লজ বাদ পড়া' },
    code: `private void btnDelete_Click(object sender, EventArgs e)
{
    string id = this.txtId.Text;
    string query = "delete from person;";
    int count = this.Da.ExecuteUpdateQuery(query);
    MessageBox.Show("Deleted: " + count);
}`,
    bugLine: 4,
    hint: { en: 'Look at Line 4—what happens to the `person` table if you run that DELETE statement?', bn: 'লাইন ৪ ভালো করে দেখুন—ওই DELETE কুয়েরি চালালে `person` টেবিলের কী অবস্থা হবে?' },
    whyWrong: {
      en: 'Line 4 omits the `where id = \'<id>\'` clause! Executing `"delete from person;"` wipes EVERY single row in the entire table instead of just the selected record.',
      bn: 'লাইন ৪-এ `where id = ...` ক্লজ দেওয়া হয়নি! এটি চালালে নির্দিষ্ট রো-এর বদলে পুরো `person` টেবিলের সব ডেটা মুছে যাবে!'
    },
    correctedCode: `string id = this.txtId.Text;
string query = "delete from person where id = '" + id + "';";
int count = this.Da.ExecuteUpdateQuery(query);`,
    correctSyntax: 'string query = "delete from person where id = \'" + id + "\';";',
    avoidTip: { en: 'Always double-check that every `UPDATE` and `DELETE` SQL query includes an exact `WHERE` condition.', bn: 'প্রতিটি `UPDATE` ও `DELETE` কুয়েরিতে সঠিক `WHERE` শর্ত আছে কিনা সবসময় যাচাই করুন।' }
  },
  {
    id: 'et-11', week: 'Week 13', category: 'Architectural Violation', difficulty: 'Medium',
    title: { en: 'Presentation Layer Accessing Database Directly', bn: 'Presentation Layer থেকে সরাসরি ডাটাবেজ অ্যাক্সেস করা' },
    code: `namespace PresentationLayer
{
    using System.Data.SqlClient;
    public class StudentForm
    {
        public void btnSave_Click()
        {
            SqlConnection con = new SqlConnection("...");
            con.Open();
        }
    }
}`,
    bugLine: 8,
    hint: { en: 'Check Week 13 Slide 23 ("Common Rules to practice"): Should Presentation Layer interact directly with the database?', bn: 'Week 13 স্লাইড ২৩ দেখুন: Presentation Layer কি সরাসরি ডাটাবেজের সাথে কথা বলতে পারবে?' },
    whyWrong: {
      en: 'Lines 3 & 8 open a `SqlConnection` directly inside `PresentationLayer`. Slide 23 explicitly states: "Presentation Layer needs no direct interact with the database"—it must call `BusinessLogicLayer`, which calls `DataAccessLayer`.',
      bn: 'Presentation Layer-এর ভেতরে সরাসরি `SqlConnection` ওপেন করা হয়েছে, যা স্লাইড ২৩-এর নিয়মের সরাসরি লঙ্ঘন। UI শুধু BLL-কে কল করবে, BLL কল করবে DAL-কে।'
    },
    correctedCode: `namespace PresentationLayer
{
    using BusinessLogicLayer;
    public class StudentForm
    {
        private StudentBLL bll = new StudentBLL();
        public void btnSave_Click() { bll.SaveStudent(); }
    }
}`,
    correctSyntax: 'PresentationLayer -> BusinessLogicLayer -> DataAccessLayer -> DB',
    avoidTip: { en: 'Keep all `System.Data.SqlClient` code strictly inside `DataAccessLayer`.', bn: 'সমস্ত `System.Data.SqlClient` কোড শুধু `DataAccessLayer`-এর ভেতরে রাখুন।' }
  },
  {
    id: 'et-12', week: 'Week 13', category: 'Architectural Violation', difficulty: 'Hard',
    title: { en: 'Wrong Project Reference Direction (Circular Dependency)', bn: 'ভুল প্রজেক্ট রেফারেন্স দিক (Circular Dependency)' },
    code: `// Visual Studio Solution Reference Configuration:
// 1. PresentationLayer  references -> BusinessLogicLayer
// 2. BusinessLogicLayer references -> DataAccessLayer
// 3. DataAccessLayer    references -> PresentationLayer
// 4. All layers         reference  -> ServiceLayer`,
    bugLine: 4,
    hint: { en: 'Check line 4 (rule #3): Can DataAccessLayer ever reference PresentationLayer?', bn: 'লাইন ৪ দেখুন: DataAccessLayer কি কখনো PresentationLayer-কে রেফারেন্স করতে পারবে?' },
    whyWrong: {
      en: 'Line 4 makes `DataAccessLayer` reference `PresentationLayer`, creating a circular dependency (`UI -> BLL -> DAL -> UI`) that Visual Studio rejects and violates Slide 23 rules.',
      bn: 'লাইন ৪-এ `DataAccessLayer` উল্টো `PresentationLayer`-কে রেফারেন্স করেছে, যা circular dependency তৈরি করে এবং স্লাইড ২৩-এর নিয়ম ভাঙে।'
    },
    correctedCode: `// Correct Reference Configuration (Slide 23):
// 1. PresentationLayer  references -> BusinessLogicLayer, ServiceLayer
// 2. BusinessLogicLayer references -> DataAccessLayer, ServiceLayer
// 3. DataAccessLayer    references -> ServiceLayer`,
    correctSyntax: 'BLL -> Presentation | DAL -> BLL | Service -> All other layers',
    avoidTip: { en: 'Dependencies flow strictly one way (top-down): UI -> BLL -> DAL, with ServiceLayer shared by all.', bn: 'ডিপেন্ডেন্সি সবসময় একমুখী (ওপর থেকে নিচে): UI -> BLL -> DAL, আর ServiceLayer সবার সাথে।' }
  }
];

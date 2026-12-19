/* ============================================================
   OOP2 C# — Output Tracing Lab Bank (12 Verified Exercises)
   Every expected output, trace step, and variable state verified.
   ============================================================ */

window.OUTPUT_TRACING_DATA = [
  {
    id: 'ot-01', week: 'Week 06', topic: 'Abstract Class & Polymorphism', difficulty: 'Easy',
    title: { en: 'Abstract Base Reference Calling Overridden Method', bn: 'Abstract বেস রেফারেন্স থেকে ওভাররাইড মেথড কল' },
    code: `using System;

abstract class Animal
{
    public abstract void Speak();
    public void Intro() { Console.WriteLine("Animal:"); Speak(); }
}

class Dog : Animal
{
    public override void Speak() { Console.WriteLine("Woof"); }
}

class Program
{
    static void Main()
    {
        Animal a = new Dog();
        a.Intro();
    }
}`,
    expectedOutput: 'Animal:\nWoof',
    hint: { en: 'Intro() prints "Animal:" first, then calls Speak() which dispatches dynamically to Dog\'s override.', bn: 'Intro() প্রথমে "Animal:" প্রিন্ট করে, এরপর Dog ক্লাসের override করা Speak() কল করে।' },
    steps: [
      'Main() creates a Dog object referenced by abstract type Animal.',
      'a.Intro() runs in Animal and prints "Animal:".',
      'Inside Intro(), Speak() resolves to Dog.Speak() and prints "Woof".'
    ],
    variables: [{ name: 'a (compile type)', value: 'Animal' }, { name: 'a (runtime object)', value: 'Dog' }],
    explanation: {
      en: 'An abstract class can hold concrete methods like Intro() that call abstract methods like Speak(). At runtime, Dog\'s overridden Speak() executes.',
      bn: 'Abstract ক্লাসের সাধারণ মেথড Intro() ভেতর থেকে abstract মেথড Speak() কল করলে রানটাইমে Dog ক্লাসের override করা Speak() রান হয়।'
    },
    commonMistakes: { en: 'Thinking a.Intro() cannot run because Animal is abstract (it runs fine via a Dog instance).', bn: 'Animal abstract বলে Intro() রান হবে না মনে করা—Dog অবজেক্ট দিয়ে এটি ঠিকই রান হয়।' }
  },
  {
    id: 'ot-02', week: 'Week 06', topic: 'Nullable HasValue & GetValueOrDefault', difficulty: 'Easy',
    title: { en: 'Tracing Nullable<int> with HasValue & GetValueOrDefault()', bn: 'HasValue এবং GetValueOrDefault() দিয়ে Nullable<int> ট্রেসিং' },
    code: `using System;

class Program
{
    static void Main()
    {
        Nullable<int> i = null;
        if (i.HasValue)
            Console.WriteLine(i.Value);
        else
            Console.WriteLine("Null");

        Console.WriteLine(i.GetValueOrDefault());
    }
}`,
    expectedOutput: 'Null\n0',
    hint: { en: 'When i is null, HasValue is false and GetValueOrDefault() returns the default value of int (0).', bn: 'i null হলে HasValue false হয় এবং GetValueOrDefault() int-এর ডিফল্ট মান 0 দেয়।' },
    steps: [
      'i is initialized to null (HasValue = false).',
      'if (i.HasValue) is false -> else branch prints "Null".',
      'i.GetValueOrDefault() safely returns 0 -> prints "0".'
    ],
    variables: [{ name: 'i', value: 'null' }, { name: 'i.HasValue', value: 'false' }, { name: 'i.GetValueOrDefault()', value: '0' }],
    explanation: {
      en: 'Matches Week 06 Slides 7 & 9 directly: HasValue evaluates false for null, and GetValueOrDefault() returns 0 instead of throwing an exception.',
      bn: 'Week 06 স্লাইড ৭ ও ৯ অনুযায়ী: i null হলে HasValue false হয় ("Null" প্রিন্ট হয়) এবং GetValueOrDefault() নিরাপদে 0 প্রিন্ট করে।'
    },
    commonMistakes: { en: 'Writing "null" instead of "0" for the second line, or capitalizing "NULL" instead of "Null".', bn: 'দ্বিতীয় লাইনে 0 না লিখে null লেখা, বা "Null"-এর জায়গায় "NULL" লেখা।' }
  },
  {
    id: 'ot-03', week: 'Week 06', topic: 'Nullable Value Assignment & Reassignment', difficulty: 'Medium',
    title: { en: 'Nullable HasValue Transition from null to Value', bn: 'null থেকে মান অ্যাসাইন করার পর HasValue পরিবর্তন' },
    code: `using System;

class Program
{
    static void Main()
    {
        int? x = null;
        Console.WriteLine(x.HasValue);
        x = 42;
        Console.WriteLine(x.HasValue);
        Console.WriteLine(x.GetValueOrDefault(99));
    }
}`,
    expectedOutput: 'False\nTrue\n42',
    hint: { en: 'C# prints booleans as "False" and "True" (capitalized). When x has a value (42), GetValueOrDefault(99) returns 42.', bn: 'C#-এ bool প্রিন্ট হয় "False" ও "True" (প্রথম অক্ষর বড়)। x-এর মান 42 থাকায় GetValueOrDefault(99) 42 রিটার্ন করে।' },
    steps: [
      'x is null -> Console.WriteLine(x.HasValue) prints "False".',
      'x is assigned 42 -> x.HasValue becomes True -> prints "True".',
      'x.GetValueOrDefault(99) ignores fallback 99 because x is non-null -> prints "42".'
    ],
    variables: [{ name: 'x (line 7)', value: 'null' }, { name: 'x (line 9)', value: '42' }],
    explanation: {
      en: 'Boolean values print as True/False in C#. Once x = 42, GetValueOrDefault(99) returns the actual value 42.',
      bn: 'C#-এ bool প্রিন্ট হয় True/False। x = 42 হওয়ার পর GetValueOrDefault(99) ডিফল্ট 99 না দিয়ে আসল মান 42 রিটার্ন করে।'
    },
    commonMistakes: { en: 'Writing lowercase "false"/"true" or thinking GetValueOrDefault(99) always returns 99.', bn: 'ছোট হাতের false/true লেখা বা GetValueOrDefault(99) সবসময় 99 দেবে ভাবা।' }
  },
  {
    id: 'ot-04', week: 'Week 06', topic: 'Null-Coalescing Operator (??)', difficulty: 'Medium',
    title: { en: 'Chained Null-Coalescing (??) Evaluation', bn: 'চেইনড Null-Coalescing (??) ট্রেসিং' },
    code: `using System;

class Program
{
    static void Main()
    {
        int? a = null;
        int? b = null;
        int? c = 15;
        int res1 = a ?? b ?? c ?? 100;
        int res2 = a ?? 7;
        Console.WriteLine(res1);
        Console.WriteLine(res2);
    }
}`,
    expectedOutput: '15\n7',
    hint: { en: '?? scans left to right and picks the FIRST non-null operand.', bn: '?? বাম থেকে ডানে চেক করে প্রথম যে মানটি null নয় সেটিই রিটার্ন করে।' },
    steps: [
      'a is null, b is null, c is 15 -> first non-null is 15 -> res1 = 15.',
      'a is null -> fallback 7 is selected -> res2 = 7.',
      'Prints 15 then 7 on separate lines.'
    ],
    variables: [{ name: 'a', value: 'null' }, { name: 'b', value: 'null' }, { name: 'c', value: '15' }, { name: 'res1', value: '15' }, { name: 'res2', value: '7' }],
    explanation: {
      en: 'Chained `??` evaluates left-to-right until it encounters a non-null value (c = 15). For res2, since a is null, it evaluates to 7.',
      bn: 'একাধিক `??` বাম থেকে ডানে চেক করে প্রথম non-null মান (c = 15) বেছে নেয়। res2-এর ক্ষেত্রে a null হওয়ায় 7 হয়।'
    },
    commonMistakes: { en: 'Assuming the rightmost value (100) wins in a ?? chain.', bn: 'চেইনের একেবারে ডানের মান (100) আউটপুট হবে মনে করা।' }
  },
  {
    id: 'ot-05', week: 'Week 06', topic: 'var & dynamic Runtime Behavior', difficulty: 'Hard',
    title: { en: 'var Static Type vs. dynamic Type Switching', bn: 'var স্ট্যাটিক টাইপ বনাম dynamic টাইপ পরিবর্তন' },
    code: `using System;

class Program
{
    static void Main()
    {
        var n = 53;
        dynamic d = 10;
        Console.WriteLine(n + d);
        d = "OOP2";
        Console.WriteLine(d + n);
    }
}`,
    expectedOutput: '63\nOOP253',
    hint: { en: 'First d is int (10), so 53 + 10 = 63. Then d becomes string "OOP2", so + performs string concatenation!', bn: 'প্রথমে d হলো int (10), তাই 53 + 10 = 63। পরে d স্ট্রিং "OOP2" হলে + স্ট্রিং জোড়া লাগিয়ে "OOP253" বানায়!' },
    steps: [
      'var n = 53 -> compiled as int (53).',
      'dynamic d = 10 -> runtime int -> n + d = 63.',
      'd = "OOP2" -> runtime type switches to string -> "OOP2" + 53 = "OOP253".'
    ],
    variables: [{ name: 'n', value: '53 (Int32)' }, { name: 'd (line 8)', value: '10 (Int32)' }, { name: 'd (line 10)', value: '"OOP2" (String)' }],
    explanation: {
      en: 'Because `dynamic` resolves operations at runtime, `n + d` performs integer addition (63) first, and after `d = "OOP2"`, `d + n` performs string concatenation ("OOP253").',
      bn: '`dynamic` রানটাইমে অপারেশন ঠিক করে: প্রথমে সংখ্যা যোগ হয়ে 63 হয়, পরে d স্ট্রিং হয়ে যাওয়ায় স্ট্রিং কনক্যাটেনেশন হয়ে "OOP253" প্রিন্ট হয়।'
    },
    commonMistakes: { en: 'Thinking `d = "OOP2"` throws a compile error (only `var` would fail; `dynamic` allows type switching).', bn: '`d = "OOP2"` এরর দেবে ভাবা—`var` হলে এরর দিত, `dynamic`-এ এটি সম্পূর্ণ বৈধ।' }
  },
  {
    id: 'ot-06', week: 'Week 10-11', topic: 'WinForms Events & State', difficulty: 'Easy',
    title: { en: 'Simulating TextChanged & Button Click Handler Execution', bn: 'TextChanged ও Button Click হ্যান্ডলার এক্সিকিউশন ট্রেসিং' },
    code: `using System;

class MockForm
{
    public string Text = "Form1";
    public string textBox1Text = "";

    public void textBox1_TextChanged()
    {
        this.Text = textBox1Text;
    }

    public void button1_Click()
    {
        Console.WriteLine("Title: " + this.Text);
        Console.WriteLine("Box: " + textBox1Text);
    }

    static void Main()
    {
        MockForm f = new MockForm();
        f.textBox1Text = "hi";
        f.textBox1_TextChanged();
        f.button1_Click();
    }
}`,
    expectedOutput: 'Title: hi\nBox: hi',
    hint: { en: 'TextChanged copies textBox1Text ("hi") into this.Text before button1_Click prints both.', bn: 'TextChanged প্রথমে this.Text-কে "hi" করে দেয়, তারপর button1_Click দুটিই প্রিন্ট করে।' },
    steps: [
      'f.Text starts as "Form1".',
      'f.textBox1Text is set to "hi", then textBox1_TextChanged() updates this.Text to "hi".',
      'button1_Click() prints "Title: hi" and "Box: hi".'
    ],
    variables: [{ name: 'f.Text', value: '"Form1" -> "hi"' }, { name: 'f.textBox1Text', value: '"hi"' }],
    explanation: {
      en: 'Mirrors Week 10-11 Slides 10–11: typing "hi" triggers TextChanged (`this.Text = textBox1.Text`), so both window title and textbox hold "hi".',
      bn: 'স্লাইড ১০–১১-এর মতোই: "hi" টাইপ করলে TextChanged ফর্মের টাইটেলও "hi" করে দেয়।'
    },
    commonMistakes: { en: 'Writing "Title: Form1" by forgetting that textBox1_TextChanged() updated this.Text.', bn: 'textBox1_TextChanged() কল হয়েছে ভুলে গিয়ে "Title: Form1" লিখে ফেলা।' }
  },
  {
    id: 'ot-07', week: 'Week 10-11', topic: 'ComboBox Index & Timer Tick', difficulty: 'Medium',
    title: { en: 'Tracing ComboBox Index Selection & 3 Timer Ticks', bn: 'ComboBox ইনডেক্স এবং ৩টি Timer Tick ট্রেসিং' },
    code: `using System;
using System.Collections.Generic;

class Program
{
    static int count = 0;
    static string label3Text = "0";

    static void timer1_Tick()
    {
        count++;
        label3Text = count.ToString();
    }

    static void Main()
    {
        var items = new List<string> { "test1", "test2", "test3" };
        int selectedIndex = items.IndexOf("test3");
        Console.WriteLine(selectedIndex + ":" + items[selectedIndex]);

        for (int i = 0; i < 3; i++) timer1_Tick();
        Console.WriteLine(label3Text);
    }
}`,
    expectedOutput: '2:test3\n3',
    hint: { en: 'Zero-based indexing: "test1"=0, "test2"=1, "test3"=2. Three timer ticks increment count from 0 to 3.', bn: 'ইনডেক্স ০ থেকে শুরু: "test3" এর ইনডেক্স ২। আর ৩ বার টিক হলে count হবে ৩।' },
    steps: [
      'items = ["test1", "test2", "test3"] -> IndexOf("test3") is 2.',
      'Prints "2:test3".',
      'Loop calls timer1_Tick() 3 times -> count goes 1 -> 2 -> 3 -> label3Text = "3".'
    ],
    variables: [{ name: 'selectedIndex', value: '2' }, { name: 'count', value: '0 -> 1 -> 2 -> 3' }, { name: 'label3Text', value: '"3"' }],
    explanation: {
      en: 'Combines Slide 13 (ComboBox 0-based index for "test3" = 2) and Slide 17 (Timer Tick incrementing count and assigning `count.ToString()`).',
      bn: 'স্লাইড ১৩ (ComboBox ইনডেক্স ২) এবং স্লাইড ১৭ (Timer Tick কাউন্টার ৩)-এর যৌথ অনুশীলন।'
    },
    commonMistakes: { en: 'Using 1-based indexing (3:test3) instead of C#\'s 0-based indexing (2:test3).', bn: 'ইনডেক্স ১ থেকে গুনে 3:test3 লেখা।' }
  },
  {
    id: 'ot-08', week: 'Week 10-11', topic: 'Multiple Forms Constructor & Event', difficulty: 'Medium',
    title: { en: 'Passing Data via Second Form Constructor', bn: 'Constructor দিয়ে দ্বিতীয় ফর্মে ডেটা পাস ট্রেসিং' },
    code: `using System;

class MyNewForm
{
    public string Text;
    public string label1Text;

    public MyNewForm(string title, string txt)
    {
        this.Text = title;
        this.label1Text = txt;
    }

    public void Show()
    {
        Console.WriteLine("[" + Text + "] " + label1Text);
    }
}

class Program
{
    static void Main()
    {
        MyNewForm f2 = new MyNewForm("My New Form", "Welcome");
        f2.Show();
    }
}`,
    expectedOutput: '[My New Form] Welcome',
    hint: { en: 'Check the exact spaces and brackets in `"[" + Text + "] " + label1Text`.', bn: 'ব্র্যাকেট এবং স্পেস ঠিকমতো খেয়াল করুন: `"[" + Text + "] " + label1Text`।' },
    steps: [
      'Constructor sets Text = "My New Form" and label1Text = "Welcome".',
      'Show() prints "[My New Form] Welcome".'
    ],
    variables: [{ name: 'Text', value: '"My New Form"' }, { name: 'label1Text', value: '"Welcome"' }],
    explanation: {
      en: 'Replicates Slide 23 where Form1 passes `"My New Form"` and `"Welcome"` through `MyNewForm`\'s constructor.',
      bn: 'স্লাইড ২৩ অনুযায়ী Form1 থেকে কনস্ট্রাক্টরের মাধ্যমে টাইটেল ও ওয়েলকাম মেসেজ দ্বিতীয় ফর্মে পাঠানো হয়েছে।'
    },
    commonMistakes: { en: 'Omitting the space after `]` or swapping the two constructor arguments.', bn: '`]`-এর পরের স্পেস বাদ দেওয়া বা দুটি আর্গুমেন্ট অদলবদল করা।' }
  },
  {
    id: 'ot-09', week: 'Week 12', topic: 'ADO.NET SQL String Construction', difficulty: 'Medium',
    title: { en: 'Tracing Generated SQL DELETE Query String (Slide 16)', bn: 'তৈরি হওয়া SQL DELETE কুয়েরি স্ট্রিং ট্রেসিং' },
    code: `using System;

class Program
{
    static void Main()
    {
        string id = "S-105";
        string query = "delete from table where id = '" + id + "';";
        Console.WriteLine(query);
    }
}`,
    expectedOutput: "delete from table where id = 'S-105';",
    hint: { en: 'Notice the single quotes around S-105 and the trailing semicolon inside the SQL string.', bn: 'S-105-এর দুই পাশে সিঙ্গেল কোট এবং শেষে সেমিকোলন আছে—খেয়াল রাখুন।' },
    steps: [
      'id = "S-105".',
      'Concatenation wraps id inside single quotes and appends a semicolon.',
      'Outputs: delete from table where id = \'S-105\';'
    ],
    variables: [{ name: 'id', value: '"S-105"' }, { name: 'query', value: '"delete from table where id = \'S-105\';"' }],
    explanation: {
      en: 'Matches Week 12 Slide 16 verbatim: string IDs in SQL must be enclosed in single quotes.',
      bn: 'Week 12 স্লাইড ১৬ অনুযায়ী SQL-এ স্ট্রিং আইডি সিঙ্গেল কোটের ভেতরে থাকে।'
    },
    commonMistakes: { en: 'Missing the single quotes around S-105 or dropping the semicolon at the end.', bn: 'S-105-এর চারপাশে সিঙ্গেল কোট বা শেষের সেমিকোলন বাদ দেওয়া।' }
  },
  {
    id: 'ot-10', week: 'Week 12', topic: 'Default Parameter in PopulateGridView', difficulty: 'Medium',
    title: { en: 'Tracing Default Parameter Overload in PopulateGridView (Slide 14)', bn: 'PopulateGridView-এ ডিফল্ট প্যারামিটার ট্রেসিং' },
    code: `using System;

class Program
{
    static void PopulateGridView(string sql = "select * from table;")
    {
        Console.WriteLine("Running: " + sql);
    }

    static void Main()
    {
        PopulateGridView();
        PopulateGridView("select * from person where id = 1;");
    }
}`,
    expectedOutput: 'Running: select * from table;\nRunning: select * from person where id = 1;',
    hint: { en: 'First call uses the default parameter; second call overrides it with the passed SQL string.', bn: 'প্রথম কলে ডিফল্ট মান ব্যবহৃত হয়, দ্বিতীয় কলে পাঠানো স্ট্রিংটি ব্যবহৃত হয়।' },
    steps: [
      'PopulateGridView() uses default sql = "select * from table;".',
      'Second call passes custom search SQL string.'
    ],
    variables: [{ name: 'sql (call 1)', value: '"select * from table;"' }, { name: 'sql (call 2)', value: '"select * from person where id = 1;"' }],
    explanation: {
      en: 'Slide 14 defines `PopulateGridView(string sql = "select * from table;")` so the same method handles both "Load All" and "Search" queries.',
      bn: 'স্লাইড ১৪-এ ডিফল্ট প্যারামিটার রাখায় একই মেথড দিয়ে সব ডেটা লোড ও সার্চ দুটোই করা যায়।'
    },
    commonMistakes: { en: 'Forgetting the "Running: " prefix or the trailing semicolon inside each SQL string.', bn: '"Running: " বা শেষের সেমিকোলন বাদ দেওয়া।' }
  },
  {
    id: 'ot-11', week: 'Week 13', topic: 'Layered Architecture Execution Flow', difficulty: 'Medium',
    title: { en: 'Tracing Execution Order Across Presentation -> BLL -> DAL', bn: 'Presentation -> BLL -> DAL এক্সিকিউশন ক্রম ট্রেসিং' },
    code: `using System;

class DAL { public string Save() { Console.WriteLine("DAL"); return "OK"; } }
class BLL
{
    DAL dal = new DAL();
    public string Process(int age)
    {
        Console.WriteLine("BLL");
        if (age < 18) return "Denied";
        return dal.Save();
    }
}
class Program
{
    static void Main()
    {
        BLL bll = new BLL();
        Console.WriteLine(bll.Process(15));
        Console.WriteLine(bll.Process(21));
    }
}`,
    expectedOutput: 'BLL\nDenied\nBLL\nDAL\nOK',
    hint: { en: 'When age = 15, BLL stops before calling DAL! When age = 21, BLL calls DAL and prints OK.', bn: 'age = 15 হলে BLL আগেই থেমে "Denied" দেয় (DAL কল হয় না)। age = 21 হলে BLL -> DAL -> OK চলে।' },
    steps: [
      'bll.Process(15) prints "BLL", age < 18 returns "Denied" (DAL never called) -> prints "Denied".',
      'bll.Process(21) prints "BLL", calls dal.Save() -> prints "DAL", returns "OK" -> prints "OK".'
    ],
    variables: [{ name: 'Call 1 (age=15)', value: 'BLL -> Denied' }, { name: 'Call 2 (age=21)', value: 'BLL -> DAL -> OK' }],
    explanation: {
      en: 'Demonstrates why Business Logic Layer protects the Data Access Layer: invalid requests never even touch the database.',
      bn: 'বিজনেস লেয়ার কীভাবে ডাটাবেজকে সুরক্ষা দেয় তা এখানে স্পষ্ট: অবৈধ ডেটা (age < 18) কখনোই DAL-এ পৌঁছায় না।'
    },
    commonMistakes: { en: 'Assuming DAL prints on both calls.', bn: 'দুইবারই DAL প্রিন্ট হবে মনে করা।' }
  },
  {
    id: 'ot-12', week: 'Week 13', topic: 'Service Layer Shared Helper', difficulty: 'Hard',
    title: { en: 'Tracing Shared Service Layer State Across Layers', bn: 'সব লেয়ারে শেয়ার করা Service Layer হেল্পার ট্রেসিং' },
    code: `using System;

class ServiceHelper
{
    public static int Calls = 0;
    public static string Log(string layer)
    {
        Calls++;
        return layer + "#" + Calls;
    }
}

class Program
{
    static void Main()
    {
        Console.WriteLine(ServiceHelper.Log("UI"));
        Console.WriteLine(ServiceHelper.Log("BLL"));
        Console.WriteLine(ServiceHelper.Log("DAL"));
    }
}`,
    expectedOutput: 'UI#1\nBLL#2\nDAL#3',
    hint: { en: 'Calls is static, so it persists across calls from UI, BLL, and DAL (1 -> 2 -> 3).', bn: 'Calls হলো static, তাই প্রতিটি কলে মান ১, ২, ৩ হয়ে বাড়তে থাকবে।' },
    steps: [
      'Log("UI"): Calls becomes 1 -> prints "UI#1".',
      'Log("BLL"): Calls becomes 2 -> prints "BLL#2".',
      'Log("DAL"): Calls becomes 3 -> prints "DAL#3".'
    ],
    variables: [{ name: 'ServiceHelper.Calls', value: '0 -> 1 -> 2 -> 3' }],
    explanation: {
      en: 'Shows how a Service Layer helper referenced by Presentation, BLL, and DAL provides consistent cross-layer logging/communication.',
      bn: 'Service Layer সব লেয়ারে রেফারেন্স থাকায় UI, BLL ও DAL একই হেল্পার ব্যবহার করতে পারে।'
    },
    commonMistakes: { en: 'Resetting Calls to 1 on each call (forgetting `static`).', bn: '`static` ভুলে গিয়ে প্রতিবার ১ প্রিন্ট করা।' }
  }
];

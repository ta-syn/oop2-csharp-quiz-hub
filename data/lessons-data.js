/* ============================================================
   OOP2 C# — Complete 16-Lesson Curriculum (All 4 Lecture Decks)
   Source-faithful to Weeks 06, 10-11, 12, and 13 PPTX slides.
   Bilingual (English + natural বাংলা). C# code never translated.
   ============================================================ */

window.LESSONS_DATA = [
  // ==========================================================
  // WEEK 06 — ABSTRACTION, NULLABLE, VAR, DYNAMIC
  // ==========================================================
  {
    id: 'w06-abstraction',
    week: 'Week 06',
    weekLabel: 'Week 06 · Abstraction & Types',
    slides: '1–4',
    title: {
      en: 'Abstraction, Abstract Classes & Abstract Methods',
      bn: 'Abstraction, Abstract Class এবং Abstract Method'
    },
    intro: {
      en: 'Abstraction is a core principle of Object-Oriented Programming used to hide internal implementation details and display only the essential features of an object.',
      bn: 'Abstraction হলো Object-Oriented Programming-এর একটি মূল নীতি, যার মাধ্যমে কোনো অবজেক্টের ভেতরের জটিল ইমপ্লিমেন্টেশন লুকিয়ে রেখে শুধু প্রয়োজনীয় ফিচারগুলো দেখানো হয়।'
    },
    enExplanation: 'From Slides 3–4: An abstract class is a special kind of class that cannot be instantiated directly with the new keyword. Its sole purpose is to be sub-classed (inherited from) by derived classes. The key advantage is that it enforces a consistent hierarchy and structure across all subclasses.',
    bnExplanation: 'স্লাইড ৩–৪ অনুযায়ী, abstract class হলো এমন একটি বিশেষ ক্লাস যার সরাসরি কোনো অবজেক্ট (new দিয়ে) তৈরি করা যায় না। এটি শুধু অন্য ক্লাস দ্বারা inherit (sub-class) হওয়ার জন্য তৈরি করা হয়। এর সবচেয়ে বড় সুবিধা হলো এটি সব সাবক্লাসের জন্য একটি নির্দিষ্ট hierarchy ও নিয়ম বাধ্যতামূলক করে দেয়।',
    supplementaryNote: {
      en: 'Slide 2 lists "2. Abstract Method" in the Topics outline, but Slides 3–4 only cover Abstraction and Abstract Classes. The abstract method syntax and override example below are provided as clearly labeled Supplementary Knowledge to ensure you are ready if the quiz asks about it.',
      bn: 'স্লাইড ২-এর টপিক লিস্টে "2. Abstract Method" উল্লেখ আছে, কিন্তু স্লাইড ৩–৪-এ শুধু Abstraction ও Abstract Class নিয়ে বলা হয়েছে। কুইজের প্রস্তুতির জন্য নিচে abstract method-এর সিনট্যাক্স ও উদাহরণ অতিরিক্ত জ্ঞান (Supplementary Knowledge) হিসেবে দেওয়া হলো।'
    },
    technicalDetails: [
      { term: 'Abstraction', en: 'Hides implementation details and exposes only essential features of an object.', bn: 'ইমপ্লিমেন্টেশন ডিটেইলস লুকিয়ে রেখে অবজেক্টের প্রয়োজনীয় ফিচার প্রদর্শন করে।' },
      { term: 'abstract class', en: 'Cannot be instantiated (new AbstractClass() causes a compile-time error); meant only to be inherited.', bn: 'সরাসরি অবজেক্ট বানানো যায় না (compile-time error দেয়); কেবল inherit করার জন্য ব্যবহৃত হয়।' },
      { term: 'Hierarchy Enforcement', en: 'Enforces a shared contract and hierarchy for all derived subclasses.', bn: 'সব সাবক্লাসের জন্য একটি নির্দিষ্ট স্ট্রাকচার ও হায়ারার্কি নিশ্চিত করে।' },
      { term: 'abstract method [Supplementary]', en: 'Declared without a body inside an abstract class; non-abstract derived classes must implement it using override.', bn: 'abstract ক্লাসের ভেতরে বডি ছাড়া ডিক্লেয়ার করা হয়; সাবক্লাসে override কীওয়ার্ড দিয়ে অবশ্যই ইমপ্লিমেন্ট করতে হয়।' }
    ],
    codeExample: {
      filename: 'AbstractionDemo.cs',
      code: `using System;

abstract class Shape
{
    public abstract double GetArea(); // Supplementary: abstract method
    public void Display()
    {
        Console.WriteLine("Area = " + GetArea());
    }
}

class Rectangle : Shape
{
    public double Width = 5, Height = 4;
    public override double GetArea()
    {
        return Width * Height;
    }
}

class Program
{
    static void Main(string[] args)
    {
        // Shape s = new Shape(); // Compile Error: cannot instantiate abstract class
        Shape r = new Rectangle();
        r.Display();
    }
}`,
      walkthrough: [
        { line: 'abstract class Shape', en: 'Declares an abstract base class that cannot be instantiated directly.', bn: 'একটি abstract বেস ক্লাস তৈরি করে যার সরাসরি অবজেক্ট বানানো যাবে না।' },
        { line: 'public abstract double GetArea();', en: '[Supplementary] Abstract method with no body—forces subclasses to implement area calculation.', bn: '[অতিরিক্ত জ্ঞান] বডি ছাড়া abstract মেথড—সাবক্লাসকে এটি ইমপ্লিমেন্ট করতে বাধ্য করে।' },
        { line: 'class Rectangle : Shape', en: 'Rectangle inherits from the abstract class Shape.', bn: 'Rectangle ক্লাসটি Shape abstract ক্লাসকে inherit করে।' },
        { line: 'public override double GetArea()', en: 'Provides the concrete implementation using the override keyword.', bn: 'override কীওয়ার্ড ব্যবহার করে মেথডটির আসল কোড লিখে দেওয়া হয়েছে।' },
        { line: 'Shape r = new Rectangle();', en: 'Polymorphic reference: abstract class reference pointing to a concrete subclass object.', bn: 'পলিমরফিজম: abstract ক্লাসের রেফারেন্স দিয়ে সাবক্লাসের অবজেক্ট ধরা হয়েছে।' }
      ],
      expectedOutput: 'Area = 20',
      outputExplanation: {
        en: 'r.Display() calls the concrete Display() method in Shape, which invokes Rectangle\'s overridden GetArea() (5 * 4 = 20) and prints "Area = 20".',
        bn: 'r.Display() কল করলে Shape ক্লাসের Display() মেথড চলে, যা Rectangle-এর override করা GetArea() (5 * 4 = 20) কল করে "Area = 20" প্রিন্ট করে।'
      }
    },
    practicalUnderstanding: {
      en: 'Think of an ATM machine: you only see the essential buttons (Withdraw, Check Balance) while the bank\'s internal encryption, database queries, and cash-counting mechanics are hidden from you.',
      bn: 'একটি ATM মেশিনের কথা ভাবুন: আপনি শুধু টাকা তোলা বা ব্যালেন্স চেক করার বাটনগুলো দেখেন, কিন্তু ভেতরের ব্যাংকিং সিস্টেম ও ডাটাবেজ প্রসেস আপনার কাছে লুকানো থাকে—এটাই Abstraction।'
    },
    examNotes: {
      definitions: {
        en: 'Abstraction hides implementation details and displays only essential features. An abstract class cannot be instantiated and is only to be sub-classed.',
        bn: 'Abstraction ইমপ্লিমেন্টেশন লুকিয়ে শুধু জরুরি ফিচার দেখায়। Abstract class থেকে সরাসরি অবজেক্ট বানানো যায় না, কেবল inherit করা যায়।'
      },
      syntax: {
        en: 'abstract class BaseName { public abstract void Method(); } -> class Child : BaseName { public override void Method() { ... } }',
        bn: 'abstract class BaseName { public abstract void Method(); } -> সাবক্লাসে override ব্যবহার করতে হবে।'
      },
      commonMistakes: {
        en: 'Trying to instantiate an abstract class with new Shape(), or forgetting the override keyword in the child class.',
        bn: 'new Shape() লিখে abstract ক্লাসের অবজেক্ট বানানোর চেষ্টা করা, বা চাইল্ড ক্লাসে override না লেখা।'
      },
      confusedConcepts: {
        en: 'Abstraction (hiding complexity/showing essential features) vs. Encapsulation (bundling data and restricting direct access via private/properties).',
        bn: 'Abstraction (জটিলতা লুকিয়ে জরুরি ফিচার দেখানো) বনাম Encapsulation (ডেটা ও মেথড একসাথে বেঁধে private দিয়ে সুরক্ষা দেওয়া)।'
      },
      likelyQuestions: {
        en: 'MCQ: Can an abstract class be instantiated? Error Tracing: Spotting new AbstractClass() compile error.',
        bn: 'MCQ: Abstract class-এর অবজেক্ট কি তৈরি করা যায়? Error Tracing: new AbstractClass() থেকে compile error বের করা।'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'Which statement about an abstract class in C# is TRUE according to Week 06 slides?',
        bn: 'Week 06 স্লাইড অনুযায়ী C#-এ abstract class সম্পর্কে কোনটি সঠিক?'
      },
      options: [
        'An abstract class can be instantiated directly using new',
        'An abstract class cannot be instantiated and is only to be sub-classed',
        'An abstract class cannot be inherited by any other class',
        'An abstract class is only used for value types'
      ],
      correctIndex: 1,
      explanation: {
        en: 'Slide 4 states directly: an abstract class cannot be instantiated and is only to be sub-classed (inherited from) to enforce hierarchies.',
        bn: 'স্লাইড ৪-এ স্পষ্ট বলা আছে: abstract class instantiate করা যায় না, এটি শুধু sub-class (inherit) করার জন্য ব্যবহৃত হয়।'
      }
    },
    revisionSummary: {
      en: 'Abstraction = hide implementation, show essential features. Abstract class = cannot instantiate, inherit only, enforces subclass hierarchy.',
      bn: 'Abstraction = ইমপ্লিমেন্টেশন লুকানো, মূল ফিচার দেখানো। Abstract class = অবজেক্ট বানানো যায় না, শুধু inherit করা যায়।'
    }
  },

  {
    id: 'w06-nullable-basics',
    week: 'Week 06',
    weekLabel: 'Week 06 · Abstraction & Types',
    slides: '5–9',
    title: {
      en: 'Nullable Types: Nullable<T>, HasValue, Value & GetValueOrDefault()',
      bn: 'Nullable Types: Nullable<T>, HasValue, Value এবং GetValueOrDefault()'
    },
    intro: {
      en: 'In C#, regular value types (like int, double, bool) cannot hold a null value. C# 2.0 introduced Nullable<T> so value type variables can also store null.',
      bn: 'C#-এ সাধারণ value type (যেমন int, double, bool) ভেরিয়েবলে null রাখা যায় না। C# 2.0-এ Nullable<T> যুক্ত করা হয়েছে যাতে value type ভেরিয়েবলও null মান ধারণ করতে পারে।'
    },
    enExplanation: 'From Slides 5–9: Writing int i = null; produces a compile-time error. Declaring Nullable<int> i = null; allows i to hold any int from -2147483648 to 2147483647 plus null. Always check i.HasValue (returns true if a value is assigned, false if null) before reading i.Value—accessing i.Value when null throws a runtime InvalidOperationException! Alternatively, i.GetValueOrDefault() safely returns the stored value or the type\'s default (0 for int) without throwing an exception.',
    bnExplanation: 'স্লাইড ৫–৯ অনুযায়ী: int i = null; লিখলে compile-time error হয়। কিন্তু Nullable<int> i = null; লিখলে এটি int-এর পুরো রেঞ্জ (-2147483648 থেকে 2147483647) ছাড়াও null রাখতে পারে। মান পড়ার আগে সবসময় i.HasValue চেক করা উচিত (মান থাকলে true, null হলে false দেয়)। কারণ i null থাকা অবস্থায় i.Value অ্যাক্সেস করলে রানটাইমে InvalidOperationException থ্রো করে! তবে i.GetValueOrDefault() ব্যবহার করলে null হলে এরর না দিয়ে ডিফল্ট মান (int-এর জন্য 0) রিটার্ন করে।',
    technicalDetails: [
      { term: 'Nullable<T>', en: 'Generic struct introduced in C# 2.0 allowing value type T to accept null.', bn: 'C# 2.0-এ যুক্ত সিনট্যাক্স যা value type T-তে null অ্যাসাইন করতে দেয়।' },
      { term: 'HasValue', en: 'Boolean property: true if assigned a non-null value, false if null or unassigned.', bn: 'বুলিয়ান প্রোপার্টি: মান থাকলে true এবং null হলে false রিটার্ন করে।' },
      { term: 'Value', en: 'Returns the underlying value, or throws InvalidOperationException at runtime if null.', bn: 'ভেতরের মান রিটার্ন করে, কিন্তু null হলে রানটাইমে InvalidOperationException দেয়।' },
      { term: 'GetValueOrDefault()', en: 'Safely returns the value if present, otherwise returns the default value of T (e.g., 0 for int).', bn: 'মান থাকলে সেটি দেয়, আর null হলে T টাইপের ডিফল্ট মান (যেমন int-এর জন্য 0) রিটার্ন করে।' }
    ],
    codeExample: {
      filename: 'NullableBasics.cs',
      code: `using System;

class Program
{
    static void Main(string[] args)
    {
        Nullable<int> i = null;

        if (i.HasValue)
            Console.WriteLine(i.Value);
        else
            Console.WriteLine("Null");

        Console.WriteLine(i.GetValueOrDefault());
    }
}`,
      walkthrough: [
        { line: 'Nullable<int> i = null;', en: 'Declares a nullable integer initialized to null (valid in C# 2.0+).', bn: 'একটি nullable int ডিক্লেয়ার করে তাতে null রাখা হয়েছে।' },
        { line: 'if (i.HasValue)', en: 'Checks whether i holds a non-null value; evaluates to false here.', bn: 'i-এর কোনো মান আছে কিনা চেক করে; এখানে এটি false হবে।' },
        { line: 'Console.WriteLine("Null");', en: 'Executes the else branch and prints Null.', bn: 'else ব্লক চলে এবং Null প্রিন্ট হয়।' },
        { line: 'Console.WriteLine(i.GetValueOrDefault());', en: 'Safely returns 0 (default of int) instead of crashing with InvalidOperationException.', bn: 'ক্র্যাশ না করে নিরাপদে int-এর ডিফল্ট মান 0 প্রিন্ট করে।' }
      ],
      expectedOutput: 'Null\n0',
      outputExplanation: {
        en: 'Because i is null, i.HasValue is false so "Null" prints first. Then i.GetValueOrDefault() returns 0 (the default value of int) and prints "0".',
        bn: 'i এর মান null হওয়ায় i.HasValue false হয় এবং প্রথমে "Null" প্রিন্ট হয়। এরপর i.GetValueOrDefault() নিরাপদে 0 রিটার্ন করে ও "0" প্রিন্ট হয়।'
      }
    },
    practicalUnderstanding: {
      en: 'In a database form, a student\'s "BonusMarks" column might be empty (NULL) until graded. A regular int forces you to store 0 (which looks like they scored zero), whereas Nullable<int> lets you distinguish "not graded yet (null)" from "scored 0".',
      bn: 'ডাটাবেজে কোনো স্টুডেন্টের BonusMarks এখনো দেওয়া না হয়ে থাকলে তা NULL হতে পারে। সাধারণ int-এ 0 রাখলে মনে হবে সে ০ পেয়েছে, কিন্তু Nullable<int> দিয়ে "এখনো মার্কস দেওয়া হয়নি (null)" আর "০ পেয়েছে" আলাদা করা যায়।'
    },
    examNotes: {
      definitions: {
        en: 'Nullable<int> range: -2147483648 to 2147483647 plus null. Introduced in C# 2.0.',
        bn: 'Nullable<int>-এর রেঞ্জ: -2147483648 থেকে 2147483647 এবং null। C# 2.0-এ এসেছে।'
      },
      syntax: {
        en: 'Nullable<int> i = null; | i.HasValue | i.Value | i.GetValueOrDefault()',
        bn: 'Nullable<int> i = null; | i.HasValue | i.Value | i.GetValueOrDefault()'
      },
      commonMistakes: {
        en: 'Calling i.Value when i is null—this compiles fine, then crashes at runtime with InvalidOperationException!',
        bn: 'i null থাকা অবস্থায় সরাসরি i.Value কল করা—এটি কম্পাইল হবে ঠিকই, কিন্তু রানটাইমে InvalidOperationException দেবে!'
      },
      confusedConcepts: {
        en: 'int i = null; is a COMPILE-TIME error, whereas accessing i.Value on a null Nullable<int> is a RUNTIME exception (InvalidOperationException).',
        bn: 'int i = null; হলো COMPILE-TIME error, আর null থাকা Nullable<int>-এ i.Value কল করা হলো RUNTIME exception (InvalidOperationException)।'
      },
      likelyQuestions: {
        en: 'MCQ: Which exception is thrown when accessing .Value on a null Nullable<int>? Output Tracing: HasValue + GetValueOrDefault().',
        bn: 'MCQ: null Nullable-এ .Value কল করলে কোন exception হয়? Output Tracing: HasValue এবং GetValueOrDefault()।'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'What happens at runtime if Nullable<int> i = null; and you execute Console.WriteLine(i.Value);?',
        bn: 'Nullable<int> i = null; রেখে Console.WriteLine(i.Value); চালালে রানটাইমে কী ঘটবে?'
      },
      options: [
        'It prints 0',
        'It prints Null',
        'It throws InvalidOperationException',
        'It causes a compile-time error'
      ],
      correctIndex: 2,
      explanation: {
        en: 'Slide 8 explicitly highlights this with a red X: accessing i.Value when i is null throws InvalidOperationException at run time.',
        bn: 'স্লাইড ৮-এ লাল ক্রস দিয়ে স্পষ্ট দেখানো হয়েছে: i null হলে i.Value অ্যাক্সেস করলে রানটাইমে InvalidOperationException থ্রো হয়।'
      }
    },
    revisionSummary: {
      en: 'int i = null -> compile error. Nullable<int> i = null -> valid (C# 2.0). HasValue -> bool. .Value on null -> InvalidOperationException. GetValueOrDefault() -> safe default (0).',
      bn: 'int i = null -> compile error। Nullable<int> i = null -> সঠিক। HasValue -> bool। null-এ .Value -> InvalidOperationException। GetValueOrDefault() -> নিরাপদে 0 দেয়।'
    }
  },

  {
    id: 'w06-nullable-operators',
    week: 'Week 06',
    weekLabel: 'Week 06 · Abstraction & Types',
    slides: '10–12',
    title: {
      en: 'Nullable Shorthand (?), Null-Coalescing (??) & Characteristics',
      bn: 'Nullable শর্টহ্যান্ড (?), Null-Coalescing (??) এবং বৈশিষ্ট্যসমূহ'
    },
    intro: {
      en: 'C# provides clean shorthand operators (? and ??) for declaring and safely unwrapping nullable types, along with strict rules on how nullable types behave.',
      bn: 'C#-এ nullable টাইপ সহজে ডিক্লেয়ার ও ব্যবহার করার জন্য ? এবং ?? অপারেটর রয়েছে, এবং এর ব্যবহারে কিছু গুরুত্বপূর্ণ নিয়ম মানতে হয়।'
    },
    enExplanation: 'From Slides 10–12: Instead of Nullable<T>, you can write the shorthand T? (e.g., int? i = null; double? D = null;). Use the null-coalescing operator ?? to safely assign a nullable type to a non-nullable type (int j = i ?? 0; assigns 0 if i is null). Five key characteristics from Slide 12: (1) Nullable types work ONLY with value types; (2) .Value throws InvalidOperationException if null; (3) .HasValue returns true/false; (4) Only == and != operators work directly—for other comparisons use the Nullable static class; (5) Nested nullable types like Nullable<Nullable<int>> cause a compile-time error.',
    bnExplanation: 'স্লাইড ১০–১২ অনুযায়ী: Nullable<T> না লিখে শর্টহ্যান্ড T? লেখা যায় (যেমন int? i = null; double? D = null;)। কোনো nullable ভেরিয়েবলের মান non-nullable ভেরিয়েবলে রাখতে ?? অপারেটর ব্যবহার করা হয় (int j = i ?? 0; — অর্থাৎ i null হলে j-তে 0 বসবে)। স্লাইড ১২-এর ৫টি মূল বৈশিষ্ট্য: (১) Nullable শুধু value type-এর জন্য; (২) null হলে .Value দিলে InvalidOperationException হয়; (৩) HasValue true/false দেয়; (৪) সরাসরি শুধু == ও != ব্যবহার করা যায়, অন্য তুলনার জন্য Nullable স্ট্যাটিক ক্লাস লাগে; (৫) নেস্টেড nullable (Nullable<Nullable<int>>) লিখলে compile-time error হয়।',
    technicalDetails: [
      { term: '? Shorthand', en: 'int? is identical to Nullable<int>; double? is identical to Nullable<double>.', bn: 'int? মানেই Nullable<int>; double? মানেই Nullable<double>।' },
      { term: '?? Operator', en: 'Null-coalescing operator: returns left operand if non-null, otherwise returns right fallback value.', bn: 'বাম পাশের মান null না হলে সেটি রিটার্ন করে, আর null হলে ডান পাশের ডিফল্ট মান রিটার্ন করে।' },
      { term: 'Value Types Only', en: 'Cannot apply Nullable<T> to reference types like string (string is already nullable).', bn: 'শুধু value type-এ ব্যবহার করা যায়; reference type-এ নয়।' },
      { term: 'No Nesting', en: 'Nullable<Nullable<int>> i; is illegal and produces a compile-time error.', bn: 'Nullable<Nullable<int>> i; অনুমোদিত নয়, compile-time error দেয়।' }
    ],
    codeExample: {
      filename: 'NullableOperators.cs',
      code: `using System;

class Program
{
    static void Main(string[] args)
    {
        int? i = null;
        int j = i ?? 0;
        Console.WriteLine(j);

        int? score = 85;
        int finalScore = score ?? 50;
        Console.WriteLine(finalScore);
    }
}`,
      walkthrough: [
        { line: 'int? i = null;', en: 'Shorthand syntax for Nullable<int> initialized to null.', bn: 'Nullable<int>-এর শর্টহ্যান্ড সিনট্যাক্স যেখানে মান null।' },
        { line: 'int j = i ?? 0;', en: 'Because i is null, ?? supplies the fallback 0 to non-nullable int j.', bn: 'যেহেতু i null, তাই ?? অপারেটর j-তে 0 অ্যাসাইন করে।' },
        { line: 'int? score = 85;', en: 'Nullable int holding a real value of 85.', bn: 'Nullable int যাতে ৮৫ রাখা আছে।' },
        { line: 'int finalScore = score ?? 50;', en: 'Because score is NOT null, ?? returns 85 and ignores 50.', bn: 'score null না হওয়ায় ?? অপারেটর ৮৫ রিটার্ন করে, ৫০ উপেক্ষা করে।' }
      ],
      expectedOutput: '0\n85',
      outputExplanation: {
        en: 'First Console.WriteLine(j) prints 0 because i was null. Second Console.WriteLine(finalScore) prints 85 because score had a value.',
        bn: 'প্রথমে i null থাকায় j-এর মান 0 প্রিন্ট হয়। দ্বিতীয়বার score-এর মান 85 থাকায় finalScore 85 প্রিন্ট হয়।'
      }
    },
    practicalUnderstanding: {
      en: 'Think of ?? as a safety net: "Use the user\'s input if they provided one; otherwise fall back to a safe default."',
      bn: '?? অপারেটরকে একটি সেফটি নেট ভাবুন: "ইউজার মান দিলে সেটা নাও, আর না দিলে (null হলে) একটা নিরাপদ ডিফল্ট মান বসিয়ে দাও।"'
    },
    examNotes: {
      definitions: {
        en: 'Shorthand operator: ? | Null-coalescing operator: ?? | Nested nullable: compile-time error.',
        bn: 'শর্টহ্যান্ড: ? | Null-coalescing: ?? | নেস্টেড nullable: compile-time error।'
      },
      syntax: {
        en: 'int? i = null; int j = i ?? 0;',
        bn: 'int? i = null; int j = i ?? 0;'
      },
      commonMistakes: {
        en: 'Writing int j = i; directly without ?? or .Value, or writing Nullable<Nullable<int>> x;.',
        bn: '?? বা .Value ছাড়া সরাসরি int j = i; লেখা, অথবা Nullable<Nullable<int>> x; লেখা।'
      },
      confusedConcepts: {
        en: '? (makes a value type nullable) vs. ?? (provides a fallback value when converting/reading a nullable).',
        bn: '? (value type-কে nullable বানায়) বনাম ?? (null হলে বিকল্প মান রিটার্ন করে)।'
      },
      likelyQuestions: {
        en: 'Error Tracing: Nullable<Nullable<int>> i; | Output Tracing: chained ?? expressions.',
        bn: 'Error Tracing: Nullable<Nullable<int>> i; | Output Tracing: ?? অপারেটরের আউটপুট।'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'Which of the following lines will cause a compile-time error in C#?',
        bn: 'নিচের কোন লাইনটি C#-এ compile-time error তৈরি করবে?'
      },
      options: [
        'int? a = null;',
        'double? d = 3.14;',
        'Nullable<Nullable<int>> x = null;',
        'int b = a ?? 10;'
      ],
      correctIndex: 2,
      explanation: {
        en: 'Slide 12 states: Nested nullable types are not allowed. Nullable<Nullable<int>> gives a compile-time error.',
        bn: 'স্লাইড ১২ অনুযায়ী নেস্টেড nullable টাইপ অনুমোদিত নয়। Nullable<Nullable<int>> compile-time error দেয়।'
      }
    },
    revisionSummary: {
      en: 'int? = Nullable<int>. ?? unwraps safely with fallback. Value types only. No nested Nullable<Nullable<T>>. Use == and != directly, or Nullable static class for other comparisons.',
      bn: 'int? = Nullable<int>। ?? নিরাপদে ডিফল্ট মান দেয়। শুধু value type-এ কাজ করে। নেস্টেড nullable অবৈধ।'
    }
  },

  {
    id: 'w06-var-keyword',
    week: 'Week 06',
    weekLabel: 'Week 06 · Abstraction & Types',
    slides: '13–16',
    title: {
      en: 'Implicitly Typed Local Variables (var in C#)',
      bn: 'Implicitly Typed Local Variables (C#-এ var কীওয়ার্ড)'
    },
    intro: {
      en: 'Introduced in C# 3.0, the var keyword lets the compiler automatically infer the exact static type of a local variable from its initialization expression.',
      bn: 'C# 3.0-এ যুক্ত var কীওয়ার্ডের মাধ্যমে কম্পাইলার নিজেই ভেরিয়েবলের প্রাথমিক মান (initialization) দেখে তার স্থায়ী টাইপ নির্ধারণ করে নেয়।'
    },
    enExplanation: 'From Slides 13–16: Variables declared at method scope can use var. An implicitly typed local variable is STILL strongly typed—writing var i = 53; is essentially rewritten by the compiler as int i = 53;. You MUST use var when storing an anonymous type (because its type name isn\'t known in advance). Strict rules: (1) var can ONLY be used for local variables—NEVER for fields, properties, method parameters, or return types; (2) Must be declared and initialized in the same statement; (3) Cannot be initialized to null, a method group, or an anonymous function; (4) Once inferred, its type cannot change.',
    bnExplanation: 'স্লাইড ১৩–১৬ অনুযায়ী: মেথড স্কোপের ভেতরের লোকাল ভেরিয়েবলে var ব্যবহার করা যায়। var দিয়ে ডিক্লেয়ার করলেও ভেরিয়েবলটি সম্পূর্ণ strongly typed (স্ট্যাটিক টাইপ)—যেমন var i = 53; লিখলে কম্পাইলার এটিকে int i = 53; হিসেবেই ধরে নেয়। Anonymous type রাখার জন্য var ব্যবহার করা বাধ্যতামূলক। কঠোর নিয়মগুলো হলো: (১) var শুধু লোকাল ভেরিয়েবলে ব্যবহার করা যাবে—কখনোই field, property, parameter বা return type হিসেবে নয়; (২) ডিক্লেয়ার করার লাইনেই অবশ্যই মান অ্যাসাইন করতে হবে; (৩) null, method group বা anonymous function দিয়ে ইনিশিয়ালাইজ করা যাবে না; (৪) একবার টাইপ ঠিক হয়ে গেলে পরে অন্য টাইপের মান রাখা যাবে না।',
    technicalDetails: [
      { term: 'Strongly Typed', en: 'Compiler determines the fixed type at compile time (e.g., var i = 53 -> System.Int32).', bn: 'কম্পাইল টাইমেই কম্পাইলার স্থায়ী টাইপ ঠিক করে দেয় (যেমন var i = 53 -> int)।' },
      { term: 'Local Scope Only', en: 'Cannot be used for class fields, properties, parameters, or method return types.', bn: 'ক্লাসের field, property, parameter বা return type-এ var লেখা যাবে না।' },
      { term: 'Same-Statement Init', en: 'var x; without immediate initialization throws a compile-time error.', bn: 'মান না দিয়ে শুধু var x; লিখলে compile-time error হয়।' },
      { term: 'Anonymous Types & LINQ', en: 'Required for anonymous types and helpful for complex query expressions.', bn: 'Anonymous type এবং জটিল query expression-এ অত্যন্ত উপযোগী।' }
    ],
    codeExample: {
      filename: 'VarDemo.cs',
      code: `using System;

class Program
{
    // var field = 10; // Compile Error: var cannot be a field!

    static void Main(string[] args)
    {
        var i = 53;                 // Inferred as System.Int32
        var str = "I am a string";  // Inferred as System.String
        var student = new { Id = 101, Name = "Rahim" }; // Anonymous type

        Console.WriteLine(i.GetType().Name);
        Console.WriteLine(str);
        Console.WriteLine(student.Name);
    }
}`,
      walkthrough: [
        { line: 'var i = 53;', en: 'Compiler inspects 53 and compiles i as Int32 (int).', bn: 'কম্পাইলার 53 দেখে i-কে Int32 হিসেবে ঠিক করে নেয়।' },
        { line: 'var str = "I am a string";', en: 'Compiler infers str as System.String.', bn: 'কম্পাইলার str-কে String হিসেবে ঠিক করে।' },
        { line: 'var student = new { Id = 101, Name = "Rahim" };', en: 'Anonymous type—var is required here to access student.Name later.', bn: 'Anonymous type—পরে student.Name অ্যাক্সেস করতে var বাধ্যতামূলক।' },
        { line: 'Console.WriteLine(i.GetType().Name);', en: 'Prints Int32, proving var is strongly typed.', bn: 'Int32 প্রিন্ট করে, যা প্রমাণ করে var আসলে strongly typed।' }
      ],
      expectedOutput: 'Int32\nI am a string\nRahim',
      outputExplanation: {
        en: 'i is compiled as System.Int32, so i.GetType().Name prints "Int32", followed by the string and anonymous object\'s Name property.',
        bn: 'i কম্পাইল টাইমে Int32 হিসেবে নির্ধারিত হয়, তাই প্রথমে "Int32", এরপর স্ট্রিং এবং শেষে "Rahim" প্রিন্ট হয়।'
      }
    },
    practicalUnderstanding: {
      en: 'var is NOT JavaScript\'s untyped var! It\'s just shorthand so you don\'t have to type long type names twice, while keeping 100% compile-time type safety and IntelliSense.',
      bn: 'C#-এর var কিন্তু JavaScript-এর var-এর মতো নয়! এখানে টাইপ সবসময় ফিক্সড ও নিরাপদ থাকে, শুধু বারবার বড় টাইপের নাম না লেখার জন্য শর্টকাট হিসেবে কাজ করে।'
    },
    examNotes: {
      definitions: {
        en: 'var (C# 3.0) = implicitly typed, strongly/statically typed local variable.',
        bn: 'var (C# 3.0) = implicitly typed কিন্তু statically/strongly typed লোকাল ভেরিয়েবল।'
      },
      syntax: {
        en: 'var x = 53; (Valid) | var y; (Error) | var z = null; (Error)',
        bn: 'var x = 53; (সঠিক) | var y; (এরর) | var z = null; (এরর)'
      },
      commonMistakes: {
        en: 'Initializing var to null (var x = null;), leaving it uninitialized (var x;), or using var as a method parameter or class field.',
        bn: 'var x = null; লেখা, মান ছাড়া var x; লেখা, অথবা মেথডের প্যারামিটার/ফিল্ডে var ব্যবহার করা।'
      },
      confusedConcepts: {
        en: 'var (compile-time fixed type) vs. dynamic (runtime changing type).',
        bn: 'var (কম্পাইল টাইমে স্থায়ী টাইপ) বনাম dynamic (রানটাইমে পরিবর্তনশীল টাইপ)।'
      },
      likelyQuestions: {
        en: 'Error Tracing: Finding illegal var declarations (field, parameter, return type, null init, type reassignment).',
        bn: 'Error Tracing: অবৈধ var ব্যবহার (field, parameter, return type, null init) খুঁজে বের করা।'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'Where is the var keyword ALLOWED in C#?',
        bn: 'C#-এ var কীওয়ার্ড কোথায় ব্যবহার করা বৈধ?'
      },
      options: [
        'As a class field',
        'As a method parameter',
        'As a method return type',
        'As an initialized local variable inside a method'
      ],
      correctIndex: 3,
      explanation: {
        en: 'Slide 15 (N.B.) explicitly warns: We cannot use var as the type of anything but locals—never for field, property, parameter, or return types.',
        bn: 'স্লাইড ১৫-এ N.B. দিয়ে স্পষ্ট লেখা আছে: var শুধু লোকাল ভেরিয়েবলে ব্যবহার করা যায়—field, property, parameter বা return type-এ নয়।'
      }
    },
    revisionSummary: {
      en: 'var = C# 3.0, statically typed, local scope ONLY, must initialize on declaration, no null init, cannot change type later, IntelliSense supported.',
      bn: 'var = C# 3.0, স্ট্যাটিক টাইপ, শুধু লোকাল ভেরিয়েবল, সাথে সাথে মান দিতে হবে, null দেওয়া যাবে না, পরে টাইপ বদলানো যাবে না।'
    }
  },

  {
    id: 'w06-dynamic-and-comparison',
    week: 'Week 06',
    weekLabel: 'Week 06 · Abstraction & Types',
    slides: '17–26',
    title: {
      en: 'Dynamic Type & Complete var vs. dynamic Comparison',
      bn: 'Dynamic Type এবং var বনাম dynamic-এর পূর্ণ তুলনা'
    },
    intro: {
      en: 'Introduced in C# 4.0 (.NET 4.5), the dynamic type bypasses compile-time type checking and resolves types, methods, and properties at runtime.',
      bn: 'C# 4.0 (.NET 4.5)-এ যুক্ত dynamic টাইপ কম্পাইল টাইম টাইপ চেকিং এড়িয়ে যায় এবং রানটাইমে ভেরিয়েবলের টাইপ, মেথড ও প্রোপার্টি নির্ধারণ করে।'
    },
    enExplanation: 'From Slides 17–26: Statically typed languages (C#, Java) validate types at compile time; dynamically typed languages (JavaScript) validate at runtime. When you write dynamic d = 1;, the compiler compiles it as object in most cases, and the actual type resolves—and can change—at runtime based on the value on the right of "=". Unlike var, dynamic does NOT need immediate initialization, can change type from int to string, can be used for properties, parameters, and return types, has NO Visual Studio IntelliSense, and catches errors only at runtime. It simplifies COM APIs (Office Automation), dynamic APIs (IronPython), HTML DOM, and CLR interoperability with Ruby/Python.',
    bnExplanation: 'স্লাইড ১৭–২৬ অনুযায়ী: স্ট্যাটিক টাইপড ভাষা (C#, Java) কম্পাইল টাইমে এরর ধরে, আর ডাইনামিক ভাষা (JavaScript) রানটাইমে। dynamic d = 1; লিখলে কম্পাইলার এটিকে বেশিরভাগ ক্ষেত্রে object হিসেবে কম্পাইল করে এবং রানটাইমে "=" এর ডানপাশের মান অনুযায়ী এর টাইপ ঠিক হয় ও বদলাতে পারে। var-এর বিপরীতে dynamic-এ সাথে সাথে মান দিতে হয় না, int থেকে string-এ টাইপ বদলানো যায়, property ও return type-এ ব্যবহার করা যায়, তবে Visual Studio-তে IntelliSense পাওয়া যায় না এবং এরর শুধু রানটাইমে ধরা পড়ে। COM APIs (Office Automation), IronPython, HTML DOM এবং Ruby/Python ইন্টারঅপারেবিলিটিতে এটি কাজে লাগে।',
    technicalDetails: [
      { term: 'C# 4.0 (.NET 4.5)', en: 'Version that introduced dynamic to bypass compile-time type checking.', bn: 'যে ভার্সনে dynamic যুক্ত করা হয়।' },
      { term: 'Compiled as object', en: 'dynamic x = 1; is compiled into object x = 1; in most cases.', bn: 'কম্পাইলার বেশিরভাগ ক্ষেত্রে dynamic-কে object হিসেবে কম্পাইল করে।' },
      { term: 'Runtime Type Switching', en: 'A dynamic variable can hold 1 (Int32) and later be reassigned "Hello" (String).', bn: 'একই dynamic ভেরিয়েবলে প্রথমে int ও পরে string রাখা যায়।' },
      { term: 'Interoperability Use Cases', en: 'COM APIs (Office Automation), IronPython, HTML DOM, Ruby/Python on CLR.', bn: 'COM APIs (Office Automation), IronPython, HTML DOM ও Ruby/Python-এর সাথে কাজ করতে ব্যবহৃত হয়।' }
    ],
    codeExample: {
      filename: 'DynamicDemo.cs',
      code: `using System;

class Program
{
    static void Main(string[] args)
    {
        dynamic obj1;          // Compiles without initialization!
        obj1 = 1;
        Console.WriteLine(obj1 + " -> " + obj1.GetType().Name);

        obj1 = "I am a string"; // Type changes at runtime!
        Console.WriteLine(obj1 + " -> " + obj1.GetType().Name);
    }
}`,
      walkthrough: [
        { line: 'dynamic obj1;', en: 'Valid! Unlike var, dynamic does not need to be initialized when declared.', bn: 'বৈধ! var-এর মতো এখানে সাথে সাথে মান দিতে হয় না।' },
        { line: 'obj1 = 1;', en: 'At runtime, obj1 resolves to System.Int32.', bn: 'রানটাইমে obj1-এর টাইপ হয় System.Int32।' },
        { line: 'obj1 = "I am a string";', en: 'At runtime, obj1 smoothly switches its type to System.String.', bn: 'রানটাইমে obj1-এর টাইপ বদলে System.String হয়ে যায়।' }
      ],
      expectedOutput: '1 -> Int32\nI am a string -> String',
      outputExplanation: {
        en: 'obj1 first holds an Int32 (1) and then changes at runtime to hold a String ("I am a string"), printing both values and their runtime type names.',
        bn: 'obj1 প্রথমে Int32 (1) ধারণ করে এবং পরে রানটাইমে String হয়ে যায়, ফলে দুটি আলাদা টাইপ প্রিন্ট হয়।'
      }
    },
    practicalUnderstanding: {
      en: 'Memorize the 6-point var vs. dynamic table from Slides 22–24: Version (C# 3.0 vs 4.0), Typing (Static vs Dynamic), Init required (Yes vs No), Error check (Compile-time vs Runtime), IntelliSense (Available vs Not available), Usage (Locals only vs Properties/Return values allowed).',
      bn: 'স্লাইড ২২–২৪-এর var বনাম dynamic পার্থক্যের ৬টি পয়েন্ট পরীক্ষার জন্য খুব গুরুত্বপূর্ণ: ভার্সন (3.0 বনাম 4.0), টাইপিং (স্ট্যাটিক বনাম ডাইনামিক), ইনিশিয়ালাইজেশন (বাধ্যতামূলক বনাম নয়), এরর চেক (কম্পাইল বনাম রানটাইম), IntelliSense (আছে বনাম নেই), এবং ব্যবহার (শুধু লোকাল বনাম প্রোপার্টি/রিটার্ন টাইপ)।'
    },
    examNotes: {
      definitions: {
        en: 'dynamic escapes compile-time type checking and resolves types, methods, and properties at runtime.',
        bn: 'dynamic কম্পাইল টাইম চেকিং এড়িয়ে রানটাইমে টাইপ, মেথড ও প্রোপার্টি নির্ধারণ করে।'
      },
      syntax: {
        en: 'dynamic d; d = 1; d = "Hi"; | public dynamic GetData() { return 42; }',
        bn: 'dynamic d; d = 1; d = "Hi"; | রিটার্ন টাইপ ও প্রোপার্টিতে ব্যবহার বৈধ।'
      },
      commonMistakes: {
        en: 'Assuming dynamic gives IntelliSense or catches typos in method names at compile time—it does NOT; typos throw runtime exceptions!',
        bn: 'মনে করা যে dynamic-এ IntelliSense থাকে বা ভুল মেথড নাম কম্পাইল টাইমে ধরা পড়ে—আসলে ভুলগুলো রানটাইমে ক্র্যাশ করে।'
      },
      confusedConcepts: {
        en: 'var (C# 3.0, compile-time, fixed type) vs. dynamic (C# 4.0, runtime, changeable type, compiled to object).',
        bn: 'var (C# 3.0, কম্পাইল টাইম, ফিক্সড) বনাম dynamic (C# 4.0, রানটাইম, পরিবর্তনশীল, object-এ কম্পাইল হয়)।'
      },
      likelyQuestions: {
        en: 'Classic exam favorite: 5–6 differences between var and dynamic; Output tracing with dynamic reassignment.',
        bn: 'পরীক্ষার সবচেয়ে কমন প্রশ্ন: var বনাম dynamic-এর পার্থক্য এবং dynamic ভেরিয়েবল পরিবর্তন করে আউটপুট ট্রেসিং।'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'Which statement accurately distinguishes dynamic from var in C#?',
        bn: 'C#-এ dynamic এবং var-এর মধ্যে কোন পার্থক্যটি সঠিক?'
      },
      options: [
        'var was introduced in C# 4.0 and dynamic in C# 3.0',
        'dynamic catches type errors at compile time and provides full IntelliSense',
        'dynamic can be used for properties and method return types, while var is local-only',
        'dynamic must always be initialized at declaration time'
      ],
      correctIndex: 2,
      explanation: {
        en: 'Slide 24 explicitly notes: var cannot be used for properties or return values (locals only), whereas dynamic can be used to create properties and return values.',
        bn: 'স্লাইড ২৪ অনুযায়ী var শুধু লোকাল ভেরিয়েবলে ব্যবহৃত হয়, কিন্তু dynamic প্রোপার্টি এবং মেথডের রিটার্ন টাইপ হিসেবেও ব্যবহার করা যায়।'
      }
    },
    revisionSummary: {
      en: 'var: C# 3.0, static, init required, compile-time errors, IntelliSense YES, local only. dynamic: C# 4.0, runtime (object), init optional, runtime errors, IntelliSense NO, properties & return types OK.',
      bn: 'var: C# 3.0, স্ট্যাটিক, init বাধ্যতামূলক, কম্পাইল এরর, IntelliSense আছে, শুধু লোকাল। dynamic: C# 4.0, রানটাইম (object), init ঐচ্ছিক, রানটাইম এরর, IntelliSense নেই, প্রোপার্টি ও রিটার্ন টাইপে বৈধ।'
    }
  },

  // ==========================================================
  // WEEK 10 & 11 — WINDOWS FORMS APPLICATION
  // ==========================================================
  {
    id: 'w10-winforms-basics',
    week: 'Week 10-11',
    weekLabel: 'Week 10–11 · Windows Forms',
    slides: '1–9',
    title: {
      en: 'Windows Forms Basics, Visual Studio Setup, Toolbox & Properties',
      bn: 'Windows Forms-এর মৌলিক ধারণা, প্রজেক্ট সেটআপ, Toolbox এবং Properties'
    },
    intro: {
      en: 'Windows Forms (WinForms) is a Graphical User Interface (GUI) class library bundled in .NET Framework or Mono Framework for building rich desktop client applications.',
      bn: 'Windows Forms (WinForms) হলো .NET Framework বা Mono Framework-এর একটি GUI ক্লাস লাইব্রেরি, যা ডেস্কটপ অ্যাপ্লিকেশন তৈরির জন্য ব্যবহৃত হয়।'
    },
    enExplanation: 'From Slides 4–9: WinForms builds desktop, tablet, and PC rich client applications—NOT web applications. To create one in Visual Studio: File -> New -> Project -> Visual C# -> Windows -> Windows Forms Application, enter Name (e.g., DemoApplication) and Location, then click OK. The Form Designer opens Form1.cs. In Solution Explorer, Form1.cs is the Form component and Program.cs is the main entry point. The Toolbox holds all draggable controls (Button, TextBox, Label, etc.), while the Properties panel configures each control\'s Name, Text, Size, Color, StartPosition, etc.',
    bnExplanation: 'স্লাইড ৪–৯ অনুযায়ী: WinForms শুধু ডেস্কটপ অ্যাপ্লিকেশন তৈরিতে ব্যবহৃত হয়, ওয়েব অ্যাপ্লিকেশনের জন্য নয়। Visual Studio-তে প্রজেক্ট বানাতে File -> New -> Project -> Visual C# -> Windows -> Windows Forms Application সিলেক্ট করে নাম ও লোকেশন দিয়ে OK ক্লিক করতে হয়। Solution Explorer-এ Form1.cs হলো মূল ফর্ম কম্পোনেন্ট এবং Program.cs হলো মেইন প্রোগ্রাম ফাইল। Toolbox থেকে ড্র্যাগ-অ্যান্ড-ড্রপ করে কন্ট্রোল (Button, Label, TextBox) ফর্মে বসানো হয় এবং Properties প্যানেলে তাদের Text, Size, Color, Name সেট করা হয়।',
    technicalDetails: [
      { term: 'WinForms', en: 'GUI class library in .NET / Mono Framework for rich desktop applications (not web apps).', bn: '.NET / Mono-এর GUI লাইব্রেরি যা ডেস্কটপ অ্যাপ বানায় (ওয়েব অ্যাপ নয়)।' },
      { term: 'Form1.cs & Program.cs', en: 'Form1.cs is the Form component (UI + code); Program.cs contains Main() that starts the app.', bn: 'Form1.cs হলো ফর্ম কম্পোনেন্ট এবং Program.cs হলো মেইন এন্ট্রি পয়েন্ট।' },
      { term: 'Toolbox Panel', en: 'Lists all UI controls (Common Controls, Containers, Menus & Toolbars, Data) to drag onto the Form.', bn: 'সব UI কন্ট্রোল (Button, TextBox ইত্যাদি) এখানে থাকে, যেখান থেকে ফর্মে ড্র্যাগ করা যায়।' },
      { term: 'Properties Panel', en: 'Configures control attributes like Text, Size, BackColor, Name, StartPosition, TopMost.', bn: 'কন্ট্রোলের Text, Size, Color, Name ইত্যাদি কনফিগার করার প্যানেল।' }
    ],
    codeExample: {
      filename: 'Program.cs',
      code: `using System;
using System.Windows.Forms;

namespace DemoApplication
{
    static class Program
    {
        [STAThread]
        static void Main()
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new Form1());
        }
    }
}`,
      walkthrough: [
        { line: 'using System.Windows.Forms;', en: 'Imports the Windows Forms GUI class library.', bn: 'Windows Forms GUI লাইব্রেরি ইম্পোর্ট করে।' },
        { line: 'static void Main()', en: 'Entry point inside Program.cs that launches the desktop application.', bn: 'Program.cs-এর মেইন মেথড যা অ্যাপ্লিকেশন চালু করে।' },
        { line: 'Application.Run(new Form1());', en: 'Starts the message loop and displays Form1 as the main window.', bn: 'Form1-কে মূল উইন্ডো হিসেবে চালু করে।' }
      ],
      expectedOutput: '[GUI Window Opens: Title "Form1", Size 300x300]',
      outputExplanation: {
        en: 'Running the WinForms project executes Program.cs, which opens the Form1 desktop window designed in Form1.cs.',
        bn: 'প্রজেক্ট রান করলে Program.cs থেকে Form1 উইন্ডোটি ডেস্কটপে ওপেন হয়।'
      }
    },
    practicalUnderstanding: {
      en: 'Remember the two key IDE panels: Toolbox = "what controls you can add", Properties = "how the selected control looks and behaves".',
      bn: 'দুটি প্যানেল আলাদা মনে রাখুন: Toolbox = ফর্মে কী কী কন্ট্রোল যোগ করবেন, Properties = সিলেক্ট করা কন্ট্রোলের সাইজ, রঙ, নাম ও টেক্সট কেমন হবে।'
    },
    examNotes: {
      definitions: {
        en: 'WinForms = GUI class library in .NET/Mono for desktop rich client apps only (not web apps).',
        bn: 'WinForms = .NET/Mono-এর ডেস্কটপ GUI লাইব্রেরি (ওয়েব অ্যাপ নয়)।'
      },
      syntax: {
        en: 'Form1.cs (Form component), Program.cs (Main entry point), System.Windows.Forms.Form.',
        bn: 'Form1.cs (ফর্ম), Program.cs (মেইন প্রোগ্রাম), System.Windows.Forms.Form।'
      },
      commonMistakes: {
        en: 'Confusing the Name property (C# variable name like txtName) with the Text property (visible caption shown to the user).',
        bn: 'Name প্রোপার্টি (কোডে ব্যবহৃত নাম) আর Text প্রোপার্টি (স্ক্রিনে দেখানো লেখা)-এর মধ্যে গুলিয়ে ফেলা।'
      },
      confusedConcepts: {
        en: 'Toolbox (library of controls) vs. Properties Panel (settings & lightning-bolt Events tab for a selected control).',
        bn: 'Toolbox (কন্ট্রোলের তালিকা) বনাম Properties Panel (সিলেক্টেড কন্ট্রোলের সেটিংস ও ইভেন্ট)।'
      },
      likelyQuestions: {
        en: 'MCQ: Can WinForms be used to develop web applications? (No!) | Which panel configures control size, color, and name? (Properties)',
        bn: 'MCQ: WinForms দিয়ে কি ওয়েব অ্যাপ বানানো যায়? (না!) | কন্ট্রোলের সাইজ ও রঙ কোথা থেকে বদলানো হয়? (Properties)'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'According to Week 10-11 slides, which statement about WinForms is TRUE?',
        bn: 'Week 10-11 স্লাইড অনুযায়ী WinForms সম্পর্কে কোনটি সঠিক?'
      },
      options: [
        'WinForms is used to build both desktop and web applications',
        'WinForms can be used only to develop Windows Forms desktop applications, not web applications',
        'Program.cs is where you drag and drop UI controls',
        'Toolbox is used to change the Size and Color of a control'
      ],
      correctIndex: 1,
      explanation: {
        en: 'Slide 4 explicitly states: "WinForms can be used only to develop the Windows Forms Applications not web applications."',
        bn: 'স্লাইড ৪-এ স্পষ্ট লেখা আছে: WinForms কেবল Windows Forms ডেস্কটপ অ্যাপ তৈরির জন্য, ওয়েব অ্যাপের জন্য নয়।'
      }
    },
    revisionSummary: {
      en: 'WinForms = .NET/Mono GUI library for desktop only (not web). Form1.cs = Form component, Program.cs = Main program. Toolbox = controls, Properties = configuration.',
      bn: 'WinForms = ডেস্কটপ GUI লাইব্রেরি (ওয়েব নয়)। Form1.cs = ফর্ম, Program.cs = মেইন। Toolbox = কন্ট্রোল, Properties = কনফিগারেশন।'
    }
  },

  {
    id: 'w10-events',
    week: 'Week 10-11',
    weekLabel: 'Week 10–11 · Windows Forms',
    slides: '10–11',
    title: {
      en: 'Events & Event Handlers in Windows Forms',
      bn: 'Windows Forms-এ Events এবং Event Handlers'
    },
    intro: {
      en: 'Events are user actions (key presses, clicks, mouse movements) or system-generated notifications (like interrupts) that an application responds to.',
      bn: 'Events হলো ইউজারের কোনো কাজ (যেমন কী প্রেস, বাটন ক্লিক, মাউস মুভমেন্ট) অথবা সিস্টেম নোটিফিকেশন, যার বিপরীতে অ্যাপ্লিকেশন প্রতিক্রিয়া জানায়।'
    },
    enExplanation: 'From Slides 10–11: Applications respond to events through event handler methods. Every standard WinForms event handler takes two parameters: (object sender, EventArgs e). For example, textBox1_TextChanged fires every time the user types in textBox1, and setting this.Text = textBox1.Text; dynamically changes the main window\'s title bar. Similarly, button1_Click fires when a user clicks button1, where MessageBox.Show(textBox1.Text); displays a popup dialog. In the Properties panel, clicking the lightning-bolt icon shows events like KeyDown, KeyPress, KeyUp, Leave (fires when the control is no longer active), and MouseClick.',
    bnExplanation: 'স্লাইড ১০–১১ অনুযায়ী: ইভেন্ট ঘটলে অ্যাপ্লিকেশন Event Handler মেথডের মাধ্যমে কাজ করে। সাধারণত প্রতিটি WinForms ইভেন্ট হ্যান্ডলারে দুটি প্যারামিটার থাকে: (object sender, EventArgs e)। যেমন: textBox1_TextChanged ইভেন্টে this.Text = textBox1.Text; লিখলে ইউজার টেক্সটবক্সে যা টাইপ করবে তা সাথে সাথে ফর্মের টাইটেল বারে দেখাবে। আর button1_Click ইভেন্টে MessageBox.Show(textBox1.Text); লিখলে বাটনে ক্লিক করার সাথে সাথে পপআপ বক্সে লেখাটি দেখাবে। Properties প্যানেলের লাইটনিং আইকনে KeyDown, KeyPress, Leave (কন্ট্রোল অ্যাক্টিভ না থাকলে ঘটে), MouseClick ইত্যাদি ইভেন্ট থাকে।',
    technicalDetails: [
      { term: 'Event', en: 'User action (click, key press, mouse move) or system notification (interrupts, IPC).', bn: 'ইউজার অ্যাকশন (ক্লিক, কী প্রেস) বা সিস্টেম নোটিফিকেশন।' },
      { term: '(object sender, EventArgs e)', en: 'Standard WinForms event handler signature: sender is the control that raised the event; e holds event data.', bn: 'স্ট্যান্ডার্ড ইভেন্ট হ্যান্ডলার সিগনেচার: sender হলো যে কন্ট্রোল ইভেন্ট ঘটিয়েছে এবং e হলো ইভেন্টের ডেটা।' },
      { term: 'TextChanged', en: 'Fires whenever text inside a TextBox is modified.', bn: 'TextBox-এর লেখা পরিবর্তন হলেই এই ইভেন্ট ঘটে।' },
      { term: 'Leave Event', en: 'Occurs when a control is no longer the active control of the form.', bn: 'কোনো কন্ট্রোল ফর্মের অ্যাক্টিভ ফোকাস হারালে Leave ইভেন্ট ঘটে।' }
    ],
    codeExample: {
      filename: 'FormEvents.cs',
      code: `private void textBox1_TextChanged(object sender, EventArgs e)
{
    // Changes the main window title when you type into the TextBox
    this.Text = textBox1.Text;
}

private void button1_Click(object sender, EventArgs e)
{
    MessageBox.Show(textBox1.Text);
}`,
      walkthrough: [
        { line: 'private void textBox1_TextChanged(object sender, EventArgs e)', en: 'Event handler triggered automatically whenever textBox1\'s content changes.', bn: 'textBox1-এ কিছু টাইপ বা পরিবর্তন করলেই এই মেথড রান হয়।' },
        { line: 'this.Text = textBox1.Text;', en: 'Sets the current Form\'s title bar (this.Text) to match what is typed in textBox1.', bn: 'বর্তমান ফর্মের টাইটেল বারকে (this.Text) textBox1-এর লেখার সমান করে দেয়।' },
        { line: 'private void button1_Click(object sender, EventArgs e)', en: 'Event handler triggered when button1 is clicked.', bn: 'button1-এ ক্লিক করলে এই মেথড রান হয়।' },
        { line: 'MessageBox.Show(textBox1.Text);', en: 'Displays a popup dialog showing the text entered in textBox1.', bn: 'পপআপ মেসেজ বক্সে textBox1-এর লেখা দেখায়।' }
      ],
      expectedOutput: '[Typing "hi" sets Form Title to "hi"; Clicking button1 opens MessageBox showing "hi"]',
      outputExplanation: {
        en: 'Typing "hi" fires TextChanged and updates the Form\'s title bar to "hi". Clicking button1 fires Click and pops up a MessageBox displaying "hi".',
        bn: 'ইউজার "hi" টাইপ করলে ফর্মের টাইটেল "hi" হয়ে যাবে, আর button1 ক্লিক করলে পপআপ বক্সে "hi" দেখাবে।'
      }
    },
    practicalUnderstanding: {
      en: 'WinForms is event-driven: your code doesn\'t run top-to-bottom once like a console app—it waits for user events (Click, TextChanged, Tick) and runs the matching handler.',
      bn: 'WinForms হলো event-driven: কনসোল অ্যাপের মতো ওপর থেকে নিচে একবার চলে থেমে যায় না, বরং ইউজারের ক্লিক বা টাইপ করার অপেক্ষায় থাকে এবং ইভেন্ট ঘটলে সংশ্লিষ্ট মেথড চালায়।'
    },
    examNotes: {
      definitions: {
        en: 'Events = user actions (key press, clicks, mouse) or system notifications; used for inter-process communication.',
        bn: 'Events = ইউজার অ্যাকশন বা সিস্টেম নোটিফিকেশন, যা inter-process communication-এও ব্যবহৃত হয়।'
      },
      syntax: {
        en: 'private void controlName_EventName(object sender, EventArgs e) { ... }',
        bn: 'private void controlName_EventName(object sender, EventArgs e) { ... }'
      },
      commonMistakes: {
        en: 'Writing MessageBox.Show(textBox1) instead of textBox1.Text, or forgetting EventArgs e in the handler signature.',
        bn: 'textBox1.Text না লিখে শুধু textBox1 লেখা, অথবা EventArgs e প্যারামিটার ভুলে যাওয়া।'
      },
      confusedConcepts: {
        en: 'this.Text (Form\'s window title) vs. textBox1.Text (the text inside the TextBox control).',
        bn: 'this.Text (ফর্মের টাইটেল বার) বনাম textBox1.Text (টেক্সটবক্সের ভেতরের লেখা)।'
      },
      likelyQuestions: {
        en: 'MCQ: When does the Leave event occur? | Code Writing: Write a button1_Click handler that shows TextBox input in a MessageBox.',
        bn: 'MCQ: Leave ইভেন্ট কখন ঘটে? | Code Writing: button1_Click হ্যান্ডলার লিখে MessageBox-এ TextBox-এর মান দেখানো।'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'What does `this.Text = textBox1.Text;` do inside `textBox1_TextChanged`?',
        bn: '`textBox1_TextChanged`-এর ভেতরে `this.Text = textBox1.Text;` কী কাজ করে?'
      },
      options: [
        'Clears the TextBox',
        'Updates the main Form window title to match the TextBox text',
        'Displays a MessageBox',
        'Closes the application'
      ],
      correctIndex: 1,
      explanation: {
        en: 'Slide 10 shows this exact snippet: `this` refers to the Form, so `this.Text` updates the Form\'s title bar as you type.',
        bn: 'স্লাইড ১০-এ এই কোডটিই দেওয়া আছে: `this` বলতে ফর্মকে বোঝায়, তাই `this.Text` ফর্মের টাইটেল বার বদলে দেয়।'
      }
    },
    revisionSummary: {
      en: 'Events = user actions/system notifications. Handler = (object sender, EventArgs e). TextChanged updates on typing; Click fires on button press; Leave fires when control loses focus.',
      bn: 'Events = ইউজার অ্যাকশন/সিস্টেম নোটিফিকেশন। সিগনেচার = (object sender, EventArgs e)। TextChanged, Click এবং Leave ইভেন্ট মনে রাখুন।'
    }
  },

  {
    id: 'w10-basic-controls',
    week: 'Week 10-11',
    weekLabel: 'Week 10–11 · Windows Forms',
    slides: '11–13',
    title: {
      en: 'Core Controls: TextBox, Button, Label, CheckBox, RadioButton, ComboBox',
      bn: 'মূল কন্ট্রোলসমূহ: TextBox, Button, Label, CheckBox, RadioButton, ComboBox'
    },
    intro: {
      en: 'Every interactive Windows Form is built from standard input, display, and selection controls found in the Toolbox.',
      bn: 'প্রতিটি ইন্টারঅ্যাক্টিভ উইন্ডোজ ফর্ম Toolbox-এর সাধারণ ইনপুট, ডিসপ্লে এবং সিলেকশন কন্ট্রোল দিয়ে তৈরি হয়।'
    },
    enExplanation: 'From Slides 11–13: TextBox accepts or displays a single line of text (and passwords/sensitive input). Button accepts click events to invoke logic. Label displays read-only text and does NOT participate in user input or capture mouse/keyboard events. CheckBox lets users select single OR multiple items. RadioButton gives a round button to choose ONLY ONE option from a group (placed inside a Panel or GroupBox). ComboBox combines a TextBox and ListBox into a dropdown showing one item at a time; populate it with comboBox1.Items.Add("...") and select via SelectedItem or SelectedIndex = comboBox1.FindStringExact("...").',
    bnExplanation: 'স্লাইড ১১–১৩ অনুযায়ী: TextBox এক লাইনের টেক্সট বা পাসওয়ার্ড ইনপুট নেয়। Button ক্লিক ইভেন্ট গ্রহণ করে লজিক চালায়। Label শুধু টেক্সট দেখানোর জন্য—এটি ইউজার ইনপুট নেয় না এবং মাউস/কীবোর্ড ইভেন্ট ক্যাপচার করে না। CheckBox দিয়ে এক বা একাধিক অপশন সিলেক্ট করা যায়। RadioButton একটি গোলাকার অপশন দেয় যেখান থেকে (Panel বা GroupBox-এর ভেতরে) শুধু একটিই সিলেক্ট করা যায়। ComboBox হলো TextBox ও ListBox-এর সমন্বয় যা ড্রপডাউন লিস্ট দেখায়; এতে comboBox1.Items.Add("...") দিয়ে আইটেম যোগ করা হয় এবং SelectedItem বা FindStringExact(...) দিয়ে সিলেক্ট করা হয়।',
    technicalDetails: [
      { term: 'TextBox & Button', en: 'TextBox accepts single-line text/passwords; Button handles Click events.', bn: 'TextBox এক লাইনের টেক্সট/পাসওয়ার্ড নেয়; Button ক্লিক ইভেন্ট হ্যান্ডেল করে।' },
      { term: 'Label', en: 'Display-only medium for text; does not accept input or capture mouse/keyboard events.', bn: 'শুধু টেক্সট দেখায়; ইউজার ইনপুট বা মাউস/কীবোর্ড ইভেন্ট নেয় না।' },
      { term: 'CheckBox vs RadioButton', en: 'CheckBox allows single or multiple selections; RadioButton allows strictly ONE selection per group container.', bn: 'CheckBox-এ একাধিক সিলেক্ট করা যায়; RadioButton-এ একটি গ্রুপে কেবল একটিই সিলেক্ট করা যায়।' },
      { term: 'ComboBox', en: 'Dropdown combining TextBox + ListBox. Methods/Props: Items.Add(), SelectedItem, SelectedIndex, FindStringExact().', bn: 'TextBox ও ListBox-এর সমন্বিত ড্রপডাউন। Items.Add(), SelectedItem, FindStringExact() ব্যবহৃত হয়।' }
    ],
    codeExample: {
      filename: 'ComboBoxDemo.cs',
      code: `// Adding items to a ComboBox (Slide 13)
comboBox1.Items.Add("test1");
comboBox1.Items.Add("test2");
comboBox1.Items.Add("test3");

// Selecting an item by value
comboBox1.SelectedItem = "test3";

// Or selecting by exact string search
comboBox1.SelectedIndex = comboBox1.FindStringExact("test3");`,
      walkthrough: [
        { line: 'comboBox1.Items.Add("test1");', en: 'Adds "test1" to the ComboBox dropdown list (index 0).', bn: 'ComboBox-এর লিস্টে "test1" যোগ করে (ইনডেক্স ০)।' },
        { line: 'comboBox1.SelectedItem = "test3";', en: 'Directly sets the currently selected item to "test3".', bn: 'সরাসরি "test3"-কে সিলেক্টেড আইটেম হিসেবে সেট করে।' },
        { line: 'comboBox1.SelectedIndex = comboBox1.FindStringExact("test3");', en: 'Finds the exact index of "test3" (2) and assigns it to SelectedIndex.', bn: '"test3"-এর সঠিক ইনডেক্স (২) খুঁজে বের করে SelectedIndex-এ বসায়।' }
      ],
      expectedOutput: '[ComboBox displays "test3" selected at index 2]',
      outputExplanation: {
        en: 'Three items are added at indices 0, 1, 2. FindStringExact("test3") returns 2, so SelectedIndex becomes 2 and "test3" appears in the ComboBox.',
        bn: '০, ১, ২ ইনডেক্সে তিনটি আইটেম যোগ হয়। FindStringExact("test3") রিটার্ন করে ২, ফলে "test3" সিলেক্ট হয়ে দেখায়।'
      }
    },
    practicalUnderstanding: {
      en: 'Use RadioButton for mutually exclusive choices like Gender (Male/Female), CheckBox for multi-select like Skills (C#, SQL, Git), and ComboBox when you have many options like Country or Department.',
      bn: 'একটি মাত্র পছন্দ (যেমন Gender) হলে RadioButton, একাধিক পছন্দ (যেমন Education: SSC, HSC) হলে CheckBox, আর অনেকগুলো অপশন থাকলে ComboBox ব্যবহার করবেন।'
    },
    examNotes: {
      definitions: {
        en: 'Label does NOT participate in user input or capture mouse/keyboard events. ComboBox = TextBox + ListBox.',
        bn: 'Label ইনপুট বা মাউস/কীবোর্ড ইভেন্ট নেয় না। ComboBox = TextBox + ListBox।'
      },
      syntax: {
        en: 'comboBox1.Items.Add("x"); | comboBox1.SelectedItem = "x"; | comboBox1.SelectedIndex = comboBox1.FindStringExact("x");',
        bn: 'comboBox1.Items.Add("x"); | SelectedItem | SelectedIndex = FindStringExact("x");'
      },
      commonMistakes: {
        en: 'Writing comboBox1.Add("test1") instead of comboBox1.Items.Add("test1").',
        bn: 'comboBox1.Items.Add(...) না লিখে ভুল করে comboBox1.Add(...) লেখা।'
      },
      confusedConcepts: {
        en: 'CheckBox (multiple allowed) vs. RadioButton (only one per Panel/GroupBox).',
        bn: 'CheckBox (একাধিক) বনাম RadioButton (এক গ্রুপে একটিই)।'
      },
      likelyQuestions: {
        en: 'MCQ: Which control combines TextBox and ListBox? | Which control does NOT capture keyboard/mouse events?',
        bn: 'MCQ: কোন কন্ট্রোল TextBox ও ListBox-এর সমন্বয়? | কোন কন্ট্রোল কীবোর্ড/মাউস ইভেন্ট নেয় না?'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'Which WinForms control combines the functionality of a TextBox and a ListBox in a dropdown?',
        bn: 'কোন WinForms কন্ট্রোলটি TextBox এবং ListBox-এর সম্মিলিত সুবিধা দেয়?'
      },
      options: ['CheckBox', 'RadioButton', 'ComboBox', 'RichTextBox'],
      correctIndex: 2,
      explanation: {
        en: 'Slide 13 defines ComboBox as providing combined functionality of a text box and a list box in a single drop-down control.',
        bn: 'স্লাইড ১৩ অনুযায়ী ComboBox একটি টেক্সটবক্স ও লিস্টবক্সের সম্মিলিত ড্রপডাউন কন্ট্রোল।'
      }
    },
    revisionSummary: {
      en: 'TextBox (single line/password), Button (click), Label (display only, no input), CheckBox (multi-select), RadioButton (single select in GroupBox/Panel), ComboBox (Items.Add, SelectedItem, FindStringExact).',
      bn: 'TextBox (এক লাইন), Button (ক্লিক), Label (শুধু ডিসপ্লে), CheckBox (একাধিক), RadioButton (একটি), ComboBox (Items.Add, SelectedItem, FindStringExact)।'
    }
  },

  {
    id: 'w10-advanced-controls',
    week: 'Week 10-11',
    weekLabel: 'Week 10–11 · Windows Forms',
    slides: '14–18',
    title: {
      en: 'Advanced Controls: DateTimePicker, PictureBox, RichTextBox, LinkLabel, Panel, GroupBox, DataGridView, Timer, MenuStrip, TabControl',
      bn: 'অ্যাডভান্সড কন্ট্রোল: DateTimePicker, PictureBox, RichTextBox, LinkLabel, Panel, GroupBox, DataGridView, Timer, MenuStrip, TabControl'
    },
    intro: {
      en: 'Beyond basic inputs, WinForms provides specialized controls for dates, images, formatted text, hyperlinks, layout grouping, database grids, timers, menus, and tabs.',
      bn: 'সাধারণ ইনপুট ছাড়াও WinForms-এ তারিখ, ছবি, ফরম্যাটেড টেক্সট, হাইপারলিঙ্ক, কন্টেইনার, ডাটাবেজ গ্রিড, টাইমার, মেনু এবং ট্যাবের জন্য বিশেষ কন্ট্রোল রয়েছে।'
    },
    enExplanation: 'From Slides 14–18: DateTimePicker selects date & time. PictureBox displays images using pictureBox1.ImageLocation = @"path";. RichTextBox supports colors, background colors, multiple fonts, and margins. LinkLabel inherits from Label to display hyperlinks and opens URLs with using System.Diagnostics; Process.Start("https://www.google.com");. Panel hosts child controls and makes hiding/showing groups easy (panel1.Visible = false;). GroupBox categorizes related controls with a titled border. DataGridView displays SQL database tables via dataGridView1.DataSource = t; (where t is a DataTable). Timer executes timer1_Tick periodically based on Enabled (true) and Interval (in milliseconds). MenuStrip builds top menus (m1ToolStripMenuItem1_Click), and TabControl manages multiple TabPages.',
    bnExplanation: 'স্লাইড ১৪–১৮ অনুযায়ী: DateTimePicker তারিখ ও সময় সিলেক্ট করে। PictureBox ছবি দেখায় (ImageLocation দিয়ে)। RichTextBox-এ রঙ, একাধিক ফন্ট ও মার্জিন দেওয়া যায়। LinkLabel হলো Label থেকে ইনহেরিট করা হাইপারলিঙ্ক কন্ট্রোল, যা using System.Diagnostics; এর Process.Start(...) দিয়ে ব্রাউজার ওপেন করে। Panel দিয়ে একদল কন্ট্রোল একসাথে hide/show করা যায় (panel1.Visible = false;)। GroupBox সম্পর্কিত কন্ট্রোলগুলোকে আলাদা ক্যাটাগরিতে সাজায়। DataGridView SQL ডাটাবেজের ডেটা দেখায় (DataSource = DataTable)। Timer নির্দিষ্ট মিলিসেকেন্ড (Interval) পরপর timer1_Tick ইভেন্ট চালায়। MenuStrip মেনু বার বানায় এবং TabControl একাধিক ট্যাব পেজ পরিচালনা করে।',
    technicalDetails: [
      { term: 'PictureBox & LinkLabel', en: 'PictureBox uses ImageLocation; LinkLabel inherits Label and uses System.Diagnostics.Process.Start().', bn: 'PictureBox-এ ImageLocation এবং LinkLabel-এ System.Diagnostics.Process.Start() ব্যবহৃত হয়।' },
      { term: 'Panel & GroupBox', en: 'Container controls: Panel easily toggles group visibility (Visible = false); GroupBox categorizes controls.', bn: 'কন্টেইনার কন্ট্রোল: Panel একসাথে hide/show করে; GroupBox ক্যাটাগরি ভাগ করে।' },
      { term: 'DataGridView', en: 'Displays tabular SQL data by assigning a DataTable to dataGridView1.DataSource.', bn: 'DataTable-কে DataSource-এ বসিয়ে SQL ডেটা টেবিল আকারে দেখায়।' },
      { term: 'Timer, MenuStrip, TabControl', en: 'Timer fires Tick every Interval ms (when Enabled=true); MenuStrip creates menus; TabControl hosts TabPages.', bn: 'Timer প্রতি Interval মিলিসেকেন্ডে Tick চালায়; MenuStrip মেনু ও TabControl ট্যাব পেজ বানায়।' }
    ],
    codeExample: {
      filename: 'AdvancedControls.cs',
      code: `using System;
using System.Data;
using System.Diagnostics;
using System.Windows.Forms;

// LinkLabel click (Slide 15)
private void linkLabel1_LinkClicked(object sender, LinkLabelLinkClickedEventArgs e)
{
    Process.Start("https://www.google.com");
}

// Panel hide + PictureBox load (Slide 16)
private void button1_Click(object sender, EventArgs e)
{
    panel1.Visible = false;
    pictureBox1.ImageLocation = @"C:\\Images\\logo.jpg";
}

// DataGridView binding (Slide 17)
private void AdminAccessLoginRecords_Load(object sender, EventArgs e)
{
    DataTable t = a.GetLoginRec();
    dataGridView1.DataSource = t;
}

// Timer Tick event (Slide 17, Interval = 100 ms)
private void timer1_Tick(object sender, EventArgs e)
{
    count++;
    label3.Text = count.ToString();
}`,
      walkthrough: [
        { line: 'using System.Diagnostics;', en: 'Required namespace to call Process.Start() in LinkLabel.', bn: 'Process.Start() কল করার জন্য এই নেমস্পেসটি অবশ্যই থাকতে হবে।' },
        { line: 'panel1.Visible = false;', en: 'Hides panel1 and every child control inside it at once.', bn: 'panel1 এবং এর ভেতরের সব কন্ট্রোল একসাথে লুকিয়ে ফেলে।' },
        { line: 'dataGridView1.DataSource = t;', en: 'Binds the DataTable returned from the database to the grid.', bn: 'ডাটাবেজ থেকে আসা DataTable-কে DataGridView-এর সাথে বাইন্ড করে।' },
        { line: 'count++; label3.Text = count.ToString();', en: 'Increments counter every Timer Interval (e.g., 100 ms) and updates label3.', bn: 'প্রতি Interval মিলিসেকেন্ড পরপর count ১ বাড়িয়ে label3-তে দেখায়।' }
      ],
      expectedOutput: '[Link opens browser; Panel hides & image loads; Grid shows rows; Label increments every 100ms]',
      outputExplanation: {
        en: 'Each handler responds to its respective WinForms event—LinkClicked, Click, Form Load, and Timer Tick.',
        bn: 'প্রতিটি ইভেন্ট হ্যান্ডলার তার নিজ নিজ ইভেন্টে (LinkClicked, Click, Load, Tick) নির্ধারিত UI আপডেট করে।'
      }
    },
    practicalUnderstanding: {
      en: 'Timer.Interval is in MILLISECONDS (1000 ms = 1 second, 100 ms = 10 ticks per second). And remember: LinkLabel inherits from Label, so just like Label, it doesn\'t accept text typing.',
      bn: 'Timer-এর Interval সবসময় মিলিসেকেন্ডে হয় (1000 ms = ১ সেকেন্ড, 100 ms = সেকেন্ডে ১০ বার)। আর LinkLabel মূলত Label থেকেই ইনহেরিট হয়েছে।'
    },
    examNotes: {
      definitions: {
        en: 'LinkLabel inherits from Label. Timer Interval is measured in milliseconds. DataGridView displays SQL database data.',
        bn: 'LinkLabel, Label ক্লাস থেকে ইনহেরিট করে। Timer Interval মিলিসেকেন্ডে মাপা হয়। DataGridView SQL ডেটা দেখায়।'
      },
      syntax: {
        en: 'using System.Diagnostics; Process.Start(url); | panel1.Visible = false; | dataGridView1.DataSource = t; | timer1_Tick',
        bn: 'System.Diagnostics + Process.Start | panel1.Visible | dataGridView1.DataSource | timer1_Tick'
      },
      commonMistakes: {
        en: 'Forgetting `using System.Diagnostics;` when using Process.Start(), or forgetting to convert int `count.ToString()` when assigning to `label3.Text`.',
        bn: 'Process.Start() ব্যবহারে `using System.Diagnostics;` ভুলে যাওয়া, বা `label3.Text = count;` লিখে `.ToString()` না দেওয়া।'
      },
      confusedConcepts: {
        en: 'Panel (borderless container great for show/hide groups) vs. GroupBox (titled border container for categorizing controls) vs. TabControl (multi-page tabs).',
        bn: 'Panel (hide/show কন্টেইনার) বনাম GroupBox (ক্যাটাগরি বর্ডার) বনাম TabControl (একাধিক ট্যাব পেজ)।'
      },
      likelyQuestions: {
        en: 'MCQ: Which unit is Timer.Interval measured in? Which namespace is needed for Process.Start? Which class does LinkLabel inherit from?',
        bn: 'MCQ: Timer.Interval-এর একক কী? Process.Start-এর নেমস্পেস কোনটি? LinkLabel কোন ক্লাস থেকে ইনহেরিট করে?'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'Which namespace must be imported to call `Process.Start("https://www.google.com");` in a LinkLabel handler?',
        bn: 'LinkLabel-এ `Process.Start("https://www.google.com");` কল করতে কোন namespace ইম্পোর্ট করতে হয়?'
      },
      options: ['System.Data', 'System.Diagnostics', 'System.IO', 'System.Drawing'],
      correctIndex: 1,
      explanation: {
        en: 'Slide 15 specifically shows `using System.Diagnostics;` right above the `linkLabel1_LinkClicked` handler.',
        bn: 'স্লাইড ১৫-এ `linkLabel1_LinkClicked`-এর ঠিক ওপরে `using System.Diagnostics;` দেখানো হয়েছে।'
      }
    },
    revisionSummary: {
      en: 'DateTimePicker (date/time), PictureBox (ImageLocation), RichTextBox (formatted text), LinkLabel (inherits Label, System.Diagnostics.Process.Start), Panel (Visible), GroupBox, DataGridView (DataSource), Timer (Interval in ms, Tick), MenuStrip, TabControl.',
      bn: 'PictureBox (ImageLocation), LinkLabel (System.Diagnostics), Panel (Visible), DataGridView (DataSource), Timer (Interval মিলিসেকেন্ডে, Tick), MenuStrip, TabControl।'
    }
  },

  {
    id: 'w10-user-events-controls-multiforms',
    week: 'Week 10-11',
    weekLabel: 'Week 10–11 · Windows Forms',
    slides: '19–24',
    title: {
      en: 'User-Defined Events, User Controls & Multiple Form Interaction',
      bn: 'User-Defined Events, User Controls এবং Multiple Form কমিউনিকেশন'
    },
    intro: {
      en: 'Real desktop applications require custom events (Publisher/Subscriber), reusable User Controls, and passing data cleanly between multiple Forms.',
      bn: 'বাস্তব ডেস্কটপ অ্যাপ্লিকেশনে কাস্টম ইভেন্ট (Publisher/Subscriber), পুনঃব্যবহারযোগ্য User Controls এবং এক ফর্ম থেকে অন্য ফর্মে ডেটা পাঠানো অপরিহার্য।'
    },
    enExplanation: 'From Slides 19–24: (1) User-Defined Events follow the Publisher–Subscriber pattern: the publisher raises an event and notifies subscribers, and subscribers attend (handle) the event (e.g., Microsoft notifies developers about product events). (2) User Controls offer 5 key advantages (Slide 21): Code re-usability, Time saving, Less effort, Easy to find & fix bugs, and Save memory. (3) Multiple Forms (Slide 23): To pass values from Form1 to a second form (MyNewForm), use a parameterized constructor in MyNewForm that calls InitializeComponent() first, then sets this.Text = title; and label1.Text = txt;.',
    bnExplanation: 'স্লাইড ১৯–২৪ অনুযায়ী: (১) User-Defined Events হলো Publisher–Subscriber মডেল: Publisher ইভেন্ট তৈরি (raise) করে এবং Subscriber-দের নোটিফাই করে, আর Subscriber সেই ইভেন্ট হ্যান্ডেল করে। (২) User Controls-এর ৫টি সুবিধা (স্লাইড ২১): Code re-usability, Time saving, Less effort, Easy to find & fix bug, এবং Save memory। (৩) Multiple Forms (স্লাইড ২৩): এক ফর্ম থেকে আরেক ফর্মে ডেটা পাঠাতে দ্বিতীয় ফর্মের constructor-এ প্যারামিটার পাঠাতে হয়, যেখানে প্রথমে InitializeComponent() কল করে পরে this.Text ও label1.Text সেট করা হয়।',
    supplementaryNote: {
      en: 'Decoded from the embedded OLE visual demos in Slides 20 & 22: Slide 20 (oleObject1.bin — 92-slide Visual Studio walkthrough) builds a WinForms "Registration & Login" app (Form1.cs) using MenuStrip (Menu, View, Tools), Panel switching between Registration and Login panels, TextBox (Name, Password masked with ****), RadioButton (Male/Female), ComboBox (Register As: Admin/User), DateTimePicker (Date of Birth), PictureBox + Browse button with OpenFileDialog (filter: Image Files(*.jpg; *.jpeg; *.gif; *)), Address TextBox, Register/Login buttons, and LinkLabel (www.google.com). Slide 22 (oleObject2.bin — 12-slide Visual Studio walkthrough) adds a reusable UserControl1.cs to the same project, places a ComboBox (Admin/User) and CheckBox on its design surface, builds the project so UserControl1 appears in the Toolbox, and drags & drops it onto Form1. Below, the Multiple Forms code is verbatim from Slide 23, and the custom delegate/event example is provided as Supplementary Knowledge.',
      bn: 'স্লাইড ২০ ও ২২-এর এমবেডেড OLE ডেমো ডিকোড করে পাওয়া গেছে: স্লাইড ২০ (oleObject1.bin — ৯২ স্লাইডের Visual Studio ওয়াকথ্রু)-তে একটি WinForms "Registration & Login" অ্যাপ (Form1.cs) তৈরি দেখানো হয়েছে যেখানে MenuStrip (Menu, View, Tools), Panel সুইচিং (Registration ও Login প্যানেল), TextBox (Name এবং **** মাস্ক করা Password), RadioButton (Male/Female), ComboBox (Register As: Admin/User), DateTimePicker (Date of Birth), PictureBox + Browse বাটন ও OpenFileDialog, Address, Register/Login বাটন এবং LinkLabel (www.google.com) একসাথে ব্যবহার করা হয়েছে। স্লাইড ২২ (oleObject2.bin — ১২ স্লাইডের Visual Studio ওয়াকথ্রু)-তে একই প্রজেক্টে UserControl1.cs তৈরি করে তাতে ComboBox (Admin/User) ও CheckBox বসিয়ে প্রজেক্ট Build করে Toolbox থেকে Form1-এ ড্র্যাগ-অ্যান্ড-ড্রপ করে রিইউজ করা দেখানো হয়েছে। নিচে Multiple Forms-এর কোড সরাসরি স্লাইড ২৩ থেকে নেওয়া হয়েছে এবং কাস্টম ইভেন্টের কোড অতিরিক্ত জ্ঞান (Supplementary Knowledge) হিসেবে যুক্ত করা হয়েছে।'
    },
    technicalDetails: [
      { term: 'Publisher & Subscriber', en: 'Publisher raises (launches) the event and notifies; Subscriber registers to handle it.', bn: 'Publisher ইভেন্ট raise করে ও নোটিফাই করে; Subscriber সেটি handle করে।' },
      { term: 'User Control Advantages', en: 'Code re-usability, Time saving, Less effort, Easy to find & fix bugs, Save memory.', bn: 'কোড পুনঃব্যবহার, সময় সাশ্রয়, কম পরিশ্রম, সহজে বাগ ফিক্স, এবং মেমোরি সাশ্রয়।' },
      { term: 'Multiple Forms Constructor', en: 'Pass data from Form1 to Form2 via Form2\'s constructor; MUST call InitializeComponent() first!', bn: 'Form1 থেকে Form2-তে ডেটা পাঠাতে constructor ব্যবহার হয়; শুরুতেই InitializeComponent() কল করা বাধ্যতামূলক!' }
    ],
    codeExample: {
      filename: 'MultipleFormsAndEvent.cs',
      code: `// Slide 23: Passing data to a second Form via Constructor
public partial class MyNewForm : Form
{
    public MyNewForm(string title, string txt)
    {
        InitializeComponent();
        this.Text = title;
        label1.Text = txt;
    }
}

// Calling from Form1 button click:
// MyNewForm f2 = new MyNewForm(textBox1.Text, textBox2.Text);
// f2.Show();

// [Supplementary Knowledge] Custom Publisher-Subscriber Event
public delegate void NotifyHandler(string msg);
public class Publisher
{
    public event NotifyHandler OnNotify;
    public void RaiseEvent() { OnNotify?.Invoke("Update Ready!"); }
}`,
      walkthrough: [
        { line: 'public MyNewForm(string title, string txt)', en: 'Parameterized constructor with the exact same name as the Form class.', bn: 'ফর্ম ক্লাসের নামেই প্যারামিটারাইজড কনস্ট্রাক্টর।' },
        { line: 'InitializeComponent();', en: 'CRITICAL: Creates label1 and all designer controls before you access them!', bn: 'খুবই জরুরি: এটি আগে কল না করলে label1 তৈরি হবে না এবং NullReferenceException দেবে!' },
        { line: 'this.Text = title; label1.Text = txt;', en: 'Sets the new form\'s window title and label text using passed values.', bn: 'পাঠানো মানগুলো দিয়ে নতুন ফর্মের টাইটেল ও লেবেল সেট করে।' },
        { line: 'public event NotifyHandler OnNotify;', en: '[Supplementary] Declares a custom event based on a delegate.', bn: '[অতিরিক্ত জ্ঞান] ডেলিগেটের ওপর ভিত্তি করে কাস্টম ইভেন্ট ডিক্লেয়ার করে।' }
      ],
      expectedOutput: '[MyNewForm opens with Title "My New Form" and Label displaying "Welcome"]',
      outputExplanation: {
        en: 'When Form1 constructs MyNewForm("My New Form", "Welcome") and calls Show(), the second window opens displaying both passed strings.',
        bn: 'Form1 থেকে MyNewForm("My New Form", "Welcome") তৈরি করে Show() কল করলে নতুন ফর্মটি ওই টাইটেল ও লেখা নিয়ে ওপেন হয়।'
      }
    },
    practicalUnderstanding: {
      en: 'When building your OOP2 project (e.g., Login Form -> Dashboard Form), pass the logged-in username or role through the Dashboard\'s constructor so it greets the user immediately.',
      bn: 'আপনার OOP2 প্রজেক্টে Login Form থেকে Dashboard Form-এ ইউজারের নাম বা রোল পাঠাতে এই Constructor পদ্ধতিই সবচেয়ে সহজ ও পরিষ্কার উপায়।'
    },
    examNotes: {
      definitions: {
        en: 'Publisher raises/notifies an event; Subscriber handles it. Constructors initialize data members of the new object and have the same name as the class.',
        bn: 'Publisher ইভেন্ট raise করে; Subscriber handle করে। Constructor-এর নাম ক্লাসের নামের সমান হয়।'
      },
      syntax: {
        en: 'public MyNewForm(string title, string txt) { InitializeComponent(); this.Text = title; label1.Text = txt; }',
        bn: 'InitializeComponent(); সবসময় কন্ট্রোল অ্যাক্সেস করার আগে লিখতে হবে।'
      },
      commonMistakes: {
        en: 'Assigning label1.Text = txt; BEFORE calling InitializeComponent();—this throws NullReferenceException because label1 is still null!',
        bn: 'InitializeComponent(); কল করার আগেই label1.Text = txt; লেখা—এতে NullReferenceException হয়!'
      },
      confusedConcepts: {
        en: 'Form (full top-level window) vs. UserControl (reusable UI component placed inside forms).',
        bn: 'Form (পূর্ণ উইন্ডো) বনাম UserControl (ফর্মের ভেতরে বারবার ব্যবহারযোগ্য UI অংশ)।'
      },
      likelyQuestions: {
        en: 'MCQ: 5 advantages of User Controls | Error Tracing: Missing or misplaced InitializeComponent() in second form constructor.',
        bn: 'MCQ: User Control-এর সুবিধাগুলো কী? | Error Tracing: InitializeComponent() বাদ পড়া বা পরে লেখা।'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'In a multi-form WinForms app, why must `InitializeComponent()` be called BEFORE `label1.Text = txt;` in the constructor?',
        bn: 'মাল্টিপল ফর্মের কনস্ট্রাক্টরে `label1.Text = txt;`-এর আগে কেন `InitializeComponent()` কল করতে হয়?'
      },
      options: [
        'It closes the previous form',
        'It instantiates and initializes designer controls like label1 so they are not null',
        'It connects to SQL Server',
        'It is optional and only changes colors'
      ],
      correctIndex: 1,
      explanation: {
        en: 'InitializeComponent() creates all designer-placed controls (like label1). Accessing label1 before it runs causes a NullReferenceException.',
        bn: 'InitializeComponent() ফর্মের সব কন্ট্রোল (যেমন label1) তৈরি করে। এর আগে label1 ব্যবহার করলে NullReferenceException হয়।'
      }
    },
    revisionSummary: {
      en: 'Events = Publisher raises/notifies, Subscriber handles. User Controls = reusable, time saving, less effort, easy bug fix, saves memory. Multi-form = pass via constructor after InitializeComponent().',
      bn: 'Events = Publisher + Subscriber। User Control = পুনঃব্যবহার, সময় ও মেমোরি সাশ্রয়। Multi-form = Constructor দিয়ে ডেটা পাঠানো (আগে InitializeComponent())।'
    }
  },

  // ==========================================================
  // WEEK 12 — DATABASE CONCEPT (ADO.NET & CRUD)
  // ==========================================================
  {
    id: 'w12-adonet-architecture',
    week: 'Week 12',
    weekLabel: 'Week 12 · Database & ADO.NET',
    slides: '1–5',
    title: {
      en: 'Introduction to ADO.NET & Connected vs. Disconnected Architecture',
      bn: 'ADO.NET পরিচিতি এবং Connected বনাম Disconnected আর্কিটেকচার'
    },
    intro: {
      en: 'ADO.NET (ActiveX Data Objects) is a .NET framework set of classes that acts as a bridge between front-end UI controls and back-end databases or XML files.',
      bn: 'ADO.NET (ActiveX Data Objects) হলো .NET-এর একটি ক্লাস ফ্রেমওয়ার্ক যা ফ্রন্ট-এন্ড কন্ট্রোল এবং ব্যাক-এন্ড ডাটাবেজ বা XML ফাইলের মধ্যে সেতু (bridge) হিসেবে কাজ করে।'
    },
    enExplanation: 'From Slides 4–5: ADO.NET provides classes and methods to retrieve and manipulate data across ASP.NET Web, Console, and Windows Applications. Its architecture maps .NET data providers to databases: System.Data.SqlClient (SQL Server), System.Data.OracleClient (Oracle), System.Data.OleDb (OleDb), and System.Data.Odbc (Odbc). ADO.NET supports two connection models: (1) Connected Architecture—the application stays connected to the database throughout processing (using Connection, Command, DataReader); (2) Disconnected Architecture—the application automatically connects and disconnects during processing and works with temporary in-memory data called a DataSet (via DataAdapter).',
    bnExplanation: 'স্লাইড ৪–৫ অনুযায়ী: ASP.NET Web, Console এবং Windows অ্যাপ্লিকেশনগুলো ADO.NET ব্যবহার করে ডাটাবেজের সাথে যুক্ত হয়। ডেটা প্রোভাইডারগুলো হলো: System.Data.SqlClient (SQL Server), OracleClient (Oracle), OleDb, এবং Odbc। ADO.NET-এ দুই ধরনের আর্কিটেকচার আছে: (১) Connected Architecture—পুরো প্রসেসিং জুড়ে অ্যাপটি ডাটাবেজের সাথে যুক্ত থাকে (Connection, Command, DataReader); (২) Disconnected Architecture—প্রয়োজনমতো স্বয়ংক্রিয়ভাবে কানেক্ট ও ডিসকানেক্ট হয় এবং অ্যাপের দিকে DataSet নামক অস্থায়ী মেমোরিতে ডেটা রেখে কাজ করে (DataAdapter-এর মাধ্যমে)।',
    technicalDetails: [
      { term: 'ADO.NET', en: 'ActiveX Data Objects — bridge between front-end controls and back-end database/XML.', bn: 'ActiveX Data Objects — ফ্রন্ট-এন্ড ও ব্যাক-এন্ড ডাটাবেজের মধ্যে সেতুবন্ধন।' },
      { term: 'Data Providers', en: 'SqlClient (SQL Server), OracleClient (Oracle), OleDb, Odbc.', bn: 'SqlClient (SQL Server), OracleClient, OleDb, Odbc।' },
      { term: 'Connected Architecture', en: 'Remains continuously connected to the database during data processing.', bn: 'পুরো প্রসেসিং চলাকালীন ডাটাবেজের সাথে সরাসরি কানেক্টেড থাকে।' },
      { term: 'Disconnected Architecture', en: 'Connects/disconnects automatically and stores temporary application-side data in a DataSet.', bn: 'স্বয়ংক্রিয়ভাবে কানেক্ট/ডিসকানেক্ট হয় এবং অ্যাপের দিকে DataSet-এ অস্থায়ী ডেটা রাখে।' }
    ],
    codeExample: {
      filename: 'AdoNetProviders.cs',
      code: `using System;
using System.Data;           // DataSet, DataTable
using System.Data.SqlClient; // SQL Server Provider (Slide 5)

class DbCheck
{
    public void ShowProviders()
    {
        string connStr = @"Data Source=.;Initial Catalog=OOP2DB;Integrated Security=True";
        SqlConnection con = new SqlConnection(connStr);
        Console.WriteLine("Provider: System.Data.SqlClient");
        Console.WriteLine("Initial State: " + con.State);
    }
}`,
      walkthrough: [
        { line: 'using System.Data;', en: 'Imports disconnected classes like DataSet and DataTable.', bn: 'DataSet ও DataTable-এর মতো ডিসকানেক্টেড ক্লাস ইম্পোর্ট করে।' },
        { line: 'using System.Data.SqlClient;', en: 'Imports SQL Server-specific classes: SqlConnection, SqlCommand, SqlDataAdapter, SqlDataReader.', bn: 'SQL Server-এর জন্য SqlConnection, SqlCommand, SqlDataAdapter ইম্পোর্ট করে।' },
        { line: 'SqlConnection con = new SqlConnection(connStr);', en: 'Creates a connection object (still Closed until con.Open() is called).', bn: 'কানেকশন অবজেক্ট তৈরি করে (Open() কল না করা পর্যন্ত Closed থাকে)।' }
      ],
      expectedOutput: 'Provider: System.Data.SqlClient\nInitial State: Closed',
      outputExplanation: {
        en: 'Before calling con.Open(), a newly instantiated SqlConnection has State equal to ConnectionState.Closed.',
        bn: 'con.Open() কল করার আগে নতুন SqlConnection-এর State থাকে Closed।'
      }
    },
    practicalUnderstanding: {
      en: 'Connected architecture is like a live phone call (stays open the whole time—fast for streaming rows via DataReader). Disconnected architecture is like downloading a spreadsheet (DataSet), editing offline, and syncing back via DataAdapter.',
      bn: 'Connected আর্কিটেকচার হলো লাইভ ফোন কলের মতো (সবসময় যুক্ত), আর Disconnected আর্কিটেকচার হলো ফাইল ডাউনলোড করে (DataSet) অফলাইনে কাজ করার মতো।'
    },
    examNotes: {
      definitions: {
        en: 'ADO = ActiveX Data Objects. Connected = stays connected. Disconnected = connects/disconnects automatically, uses DataSet.',
        bn: 'ADO = ActiveX Data Objects। Connected = সারাক্ষণ যুক্ত। Disconnected = স্বয়ংক্রিয়ভাবে কানেক্ট/ডিসকানেক্ট ও DataSet ব্যবহার।'
      },
      syntax: {
        en: 'using System.Data; using System.Data.SqlClient;',
        bn: 'using System.Data; using System.Data.SqlClient;'
      },
      commonMistakes: {
        en: 'Mixing up Connected (DataReader) with Disconnected (DataSet + DataAdapter).',
        bn: 'Connected (DataReader) আর Disconnected (DataSet + DataAdapter)-এর মধ্যে গুলিয়ে ফেলা।'
      },
      confusedConcepts: {
        en: 'System.Data.SqlClient (SQL Server) vs. System.Data.OleDb / System.Data.Odbc (other data sources).',
        bn: 'SqlClient (SQL Server) বনাম OleDb / Odbc (অন্যান্য ডাটাবেজ)।'
      },
      likelyQuestions: {
        en: 'MCQ: Full form of ADO? Difference between Connected and Disconnected architecture?',
        bn: 'MCQ: ADO-এর পূর্ণরূপ কী? Connected ও Disconnected আর্কিটেকচারের পার্থক্য কী?'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'In ADO.NET Disconnected Architecture, what object holds temporary data on the application side?',
        bn: 'ADO.NET-এর Disconnected আর্কিটেকচারে অ্যাপ্লিকেশনের দিকে অস্থায়ী ডেটা কোন অবজেক্টে থাকে?'
      },
      options: ['SqlConnection', 'DataSet', 'SqlCommand', 'ExecuteScalar'],
      correctIndex: 1,
      explanation: {
        en: 'Slide 5 states: "The application uses temporary data on the application side called a DataSet."',
        bn: 'স্লাইড ৫ অনুযায়ী Disconnected আর্কিটেকচারে অ্যাপ্লিকেশনের দিকে DataSet-এ অস্থায়ী ডেটা রাখা হয়।'
      }
    },
    revisionSummary: {
      en: 'ADO.NET = ActiveX Data Objects (bridge UI <-> DB). Providers: SqlClient, OracleClient, OleDb, Odbc. Connected = continuous connection. Disconnected = auto connect/disconnect + DataSet.',
      bn: 'ADO.NET = ActiveX Data Objects। Connected = অবিরত কানেকশন। Disconnected = অটো কানেক্ট/ডিসকানেক্ট + DataSet।'
    }
  },

  {
    id: 'w12-adonet-classes',
    week: 'Week 12',
    weekLabel: 'Week 12 · Database & ADO.NET',
    slides: '6–11',
    title: {
      en: 'Core ADO.NET Classes: Connection, Command, DataReader, DataAdapter & DataSet',
      bn: 'ADO.NET-এর ৫টি মূল ক্লাস: Connection, Command, DataReader, DataAdapter ও DataSet'
    },
    intro: {
      en: 'ADO.NET database programming revolves around five core classes: Connection, Command, DataReader, DataAdapter, and DataSet.',
      bn: 'ADO.NET-এর সমস্ত ডাটাবেজ কাজ পাঁচটি মূল ক্লাসের ওপর ভিত্তি করে চলে: Connection, Command, DataReader, DataAdapter এবং DataSet।'
    },
    enExplanation: 'From Slides 6–11: (1) Connection Class connects to the database and manages transactions and connection pooling. (2) Command Class stores and executes SQL statements and Stored Procedures via 4 key methods: ExecuteReader (returns rows to client), ExecuteNonQuery (runs INSERT/UPDATE/DELETE or stored procs that modify data), ExecuteScalar (returns a single value like row count), and ExecuteXMLReader (SqlClient only—returns XMLReader from SQL Server). (3) DataReader Class works with Command to execute SELECT and read returned rows forward-only. (4) DataAdapter connects DataSets to underlying database tables, views, and stored procedures—ideal for WinForms data-bound controls. (5) DataSet is "the heart of ADO.NET"—a disconnected subset of the DB containing DataTable (with DataColumn & DataRow) and DataRelation objects. Key DataSet properties: Namespace, Prefix, Relations, Tables; methods: GetDataSetSchema, GetType, Copy, Clone, Equals.',
    bnExplanation: 'স্লাইড ৬–১১ অনুযায়ী: (১) Connection Class ডাটাবেজের সাথে যুক্ত হয় এবং transaction ও connection pooling পরিচালনা করে। (২) Command Class SQL স্টেটমেন্ট ও Stored Procedure চালায় ৪টি মেথডে: ExecuteReader (সারি রিটার্ন করে), ExecuteNonQuery (INSERT/UPDATE/DELETE চালায়), ExecuteScalar (শুধু একটি মান যেমন row count রিটার্ন করে), এবং ExecuteXMLReader (SqlClient-এ XML রিটার্ন করে)। (৩) DataReader ক্লাস Command-এর সাথে মিলে SELECT কুয়েরির সারিগুলো পড়ে। (৪) DataAdapter ডাটাবেজের সাথে DataSet-কে যুক্ত করে। (৫) DataSet হলো "heart of ADO.NET"—এতে DataTable (DataColumn ও DataRow সহ) এবং DataRelation থাকে।',
    technicalDetails: [
      { term: 'Connection Class', en: 'Connects to DB; also manages transactions and connection pooling.', bn: 'ডাটাবেজ কানেক্ট করে; transaction ও connection pooling ম্যানেজ করে।' },
      { term: 'Command Methods', en: 'ExecuteReader (rows), ExecuteNonQuery (INSERT/UPDATE/DELETE), ExecuteScalar (single value), ExecuteXMLReader (XML stream).', bn: 'ExecuteReader (সারি), ExecuteNonQuery (INSERT/UPDATE/DELETE), ExecuteScalar (একটি মান), ExecuteXMLReader (XML)।' },
      { term: 'DataReader vs DataAdapter', en: 'DataReader reads SELECT rows in connected mode; DataAdapter bridges DB and disconnected DataSet.', bn: 'DataReader কানেক্টেড মোডে SELECT পড়ে; DataAdapter ডিসকানেক্টেড DataSet-কে ডাটাবেজের সাথে যুক্ত করে।' },
      { term: 'DataSet ("Heart of ADO.NET")', en: 'Collection of DataTable (DataColumn + DataRow) and DataRelation. Props: Tables, Relations, Namespace, Prefix. Methods: Copy, Clone, GetDataSetSchema.', bn: 'DataTable ও DataRelation-এর সমষ্টি। প্রোপার্টি: Tables, Relations; মেথড: Copy, Clone।' }
    ],
    codeExample: {
      filename: 'CommandMethodsSummary.cs',
      code: `using System;
using System.Data.SqlClient;

// Choosing the right SqlCommand method (Slide 9):
// 1. SELECT multiple rows (Connected):
SqlCommand cmd1 = new SqlCommand("SELECT * FROM Person", con);
SqlDataReader reader = cmd1.ExecuteReader();

// 2. INSERT / UPDATE / DELETE (Returns affected row count):
SqlCommand cmd2 = new SqlCommand("DELETE FROM Person WHERE Id = 5", con);
int rowsAffected = cmd2.ExecuteNonQuery();

// 3. Single calculated value (COUNT, MAX, SUM):
SqlCommand cmd3 = new SqlCommand("SELECT COUNT(*) FROM Person", con);
int total = (int)cmd3.ExecuteScalar();`,
      walkthrough: [
        { line: 'cmd1.ExecuteReader()', en: 'Use for SELECT statements when reading rows in connected mode.', bn: 'কানেক্টেড মোডে SELECT কুয়েরি থেকে সারি পড়ার জন্য ব্যবহৃত হয়।' },
        { line: 'cmd2.ExecuteNonQuery()', en: 'Use for INSERT, UPDATE, DELETE; returns the integer number of affected rows.', bn: 'INSERT, UPDATE, DELETE চালাতে ব্যবহৃত হয়; কতগুলো সারি বদলেছে তা রিটার্ন করে।' },
        { line: 'cmd3.ExecuteScalar()', en: 'Use when the SQL query returns a single value like COUNT(*) or SUM().', bn: 'COUNT(*) বা SUM()-এর মতো একটি মাত্র মান পাওয়ার জন্য ব্যবহৃত হয়।' }
      ],
      expectedOutput: '[ExecuteReader -> SqlDataReader | ExecuteNonQuery -> int rows | ExecuteScalar -> single object]',
      outputExplanation: {
        en: 'Picking the right Execute* method on SqlCommand is one of the highest-frequency OOP2 exam questions.',
        bn: 'সঠিক কাজের জন্য সঠিক Execute* মেথড বেছে নেওয়া OOP2 কুইজের অন্যতম জনপ্রিয় প্রশ্ন।'
      }
    },
    practicalUnderstanding: {
      en: 'Quick memory trick: Reader = Rows, NonQuery = No result table (Insert/Update/Delete), Scalar = Single value, XMLReader = XML stream.',
      bn: 'মনে রাখার সহজ কৌশল: Reader = সারি, NonQuery = Insert/Update/Delete, Scalar = একটি মাত্র মান, XMLReader = XML ডেটা।'
    },
    examNotes: {
      definitions: {
        en: 'DataSet = heart of ADO.NET (DataTable + DataRelation). Connection = manages transactions & connection pooling.',
        bn: 'DataSet = ADO.NET-এর হৃদপিণ্ড। Connection = transaction ও connection pooling পরিচালনা করে।'
      },
      syntax: {
        en: 'ExecuteReader() | ExecuteNonQuery() | ExecuteScalar() | ExecuteXMLReader()',
        bn: 'ExecuteReader() | ExecuteNonQuery() | ExecuteScalar() | ExecuteXMLReader()'
      },
      commonMistakes: {
        en: 'Calling ExecuteReader() for an INSERT/DELETE statement instead of ExecuteNonQuery(), or using ExecuteNonQuery() when you want a COUNT(*).',
        bn: 'INSERT/DELETE-এ ExecuteNonQuery()-এর বদলে ExecuteReader() লেখা, বা COUNT(*)-এ ExecuteScalar() না লেখা।'
      },
      confusedConcepts: {
        en: 'DataSet.Copy() (copies schema AND data) vs. DataSet.Clone() (copies schema/structure ONLY, no rows).',
        bn: 'DataSet.Copy() (স্ট্রাকচার ও ডেটা দুটোই কপি করে) বনাম DataSet.Clone() (শুধু স্ট্রাকচার কপি করে, ডেটা নয়)।'
      },
      likelyQuestions: {
        en: 'MCQ: Match all 4 Command methods to their exact purpose; Which class manages connection pooling?',
        bn: 'MCQ: Command-এর ৪টি মেথডের কাজ কী? Connection pooling কোন ক্লাস ম্যানেজ করে?'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'Which `Command` method returns ONLY a single value, such as `SELECT COUNT(*) FROM Student`?',
        bn: '`SELECT COUNT(*) FROM Student`-এর মতো একটি মাত্র মান রিটার্ন করতে কোন `Command` মেথড ব্যবহার করা হয়?'
      },
      options: ['ExecuteReader', 'ExecuteNonQuery', 'ExecuteScalar', 'ExecuteXMLReader'],
      correctIndex: 2,
      explanation: {
        en: 'Slide 9 states: ExecuteScalar only returns a single value, such as a count of rows or a calculated value.',
        bn: 'স্লাইড ৯ অনুযায়ী ExecuteScalar কেবল একটি একক মান (যেমন সারি সংখ্যা) রিটার্ন করে।'
      }
    },
    revisionSummary: {
      en: '5 Core Classes: Connection (pooling/transactions), Command (ExecuteReader, ExecuteNonQuery, ExecuteScalar, ExecuteXMLReader), DataReader (SELECT rows), DataAdapter (bridges DB & DataSet), DataSet (heart of ADO.NET: DataTables + DataRelations).',
      bn: '৫টি ক্লাস: Connection, Command (৪টি Execute মেথড), DataReader, DataAdapter, DataSet (DataTables + DataRelations)।'
    }
  },

  {
    id: 'w12-adonet-crud',
    week: 'Week 12',
    weekLabel: 'Week 12 · Database & ADO.NET',
    slides: '12–16',
    title: {
      en: 'ADO.NET Connection Example, Binding DataGridView & CRUD Operations',
      bn: 'ADO.NET কানেকশন উদাহরণ, DataGridView বাইন্ডিং এবং CRUD অপারেশন'
    },
    intro: {
      en: 'CRUD stands for Create (Insert), Read (Select/Search), Update, and Delete—the four core database operations implemented in desktop management systems.',
      bn: 'CRUD মানে Create (Insert), Read (Select/Search), Update এবং Delete—যেগুলো ডেস্কটপ ম্যানেজমেন্ট সিস্টেমের চারটি মূল ডাটাবেজ অপারেশন।'
    },
    enExplanation: 'From Slides 12–16: Slide 12 shows the standard 6-step ADO.NET fill workflow: SqlConnection -> Open() -> SqlCommand -> SqlDataAdapter -> DataSet + sda.Fill(ds) -> Close(). Slide 14 shows PopulateGridView(string sql = "select * from table;") which calls this.Da.ExecuteQuery(sql), sets this.dgvMain.AutoGenerateColumns = false;, and assigns this.dgvMain.DataSource = dt;. Slides 15–16 show Insert, Update, and Delete SQL strings passed to int count = this.Da.ExecuteUpdateQuery(query); (returning affected rows).',
    bnExplanation: 'স্লাইড ১২–১৬ অনুযায়ী: স্লাইড ১২-তে ৬টি ধাপে ডাটাবেজ থেকে ডেটা আনা দেখানো হয়েছে: SqlConnection -> Open() -> SqlCommand -> SqlDataAdapter -> DataSet ও sda.Fill(ds) -> Close()। স্লাইড ১৪-তে PopulateGridView মেথডে this.Da.ExecuteQuery(sql) দিয়ে ডেটা এনে AutoGenerateColumns = false এবং DataSource = dt সেট করা হয়েছে। স্লাইড ১৫–১৬-তে Insert, Update এবং Delete কুয়েরি লিখে int count = this.Da.ExecuteUpdateQuery(query); কল করা হয়েছে।',
    supplementaryNote: {
      en: 'Slides 14–16 use a custom helper object `this.Da` (`ExecuteQuery` / `ExecuteUpdateQuery`) whose internal class code is not shown in the deck. Internally, `ExecuteQuery` wraps `SqlDataAdapter.Fill()` returning a `DataTable`/`DataSet`, and `ExecuteUpdateQuery` wraps `SqlCommand.ExecuteNonQuery()` returning `int`. Also [Supplementary Best Practice]: in production apps, prefer parameterized queries (`SqlParameter`) over string concatenation to prevent SQL injection, though know the exact slide syntax for your exam.',
      bn: 'স্লাইড ১৪–১৬-তে `this.Da` (`ExecuteQuery` / `ExecuteUpdateQuery`) হেল্পার অবজেক্ট ব্যবহৃত হয়েছে যার ভেতরের কোড স্লাইডে দেওয়া নেই। ভেতরে `ExecuteQuery` হলো `SqlDataAdapter.Fill()` এবং `ExecuteUpdateQuery` হলো `SqlCommand.ExecuteNonQuery()`-এর র‍্যাপার। [অতিরিক্ত নোট]: বাস্তব প্রজেক্টে SQL Injection এড়াতে `SqlParameter` ব্যবহার করা ভালো, তবে পরীক্ষার জন্য স্লাইডের সিনট্যাক্সটিও ভালো করে জেনে রাখুন।'
    },
    technicalDetails: [
      { term: 'sda.Fill(ds)', en: 'Uses SqlDataAdapter to execute the SELECT command and load results into DataSet ds.', bn: 'SqlDataAdapter দিয়ে SELECT কুয়েরি চালিয়ে DataSet ds-এ ডেটা লোড করে।' },
      { term: 'PopulateGridView', en: 'Uses default parameter sql = "select * from table;", sets AutoGenerateColumns = false, binds DataSource = dt.', bn: 'ডিফল্ট প্যারামিটার সহ ডেটা এনে AutoGenerateColumns = false ও DataSource = dt সেট করে।' },
      { term: 'INSERT & UPDATE', en: 'String columns wrapped in single quotes (\'...\'), numeric columns (val1, val2) without quotes; executed via ExecuteUpdateQuery(query).', bn: 'টেক্সট কলাম সিঙ্গেল কোট (\'...\')-এর ভেতরে এবং সংখ্যা কোট ছাড়া লিখে ExecuteUpdateQuery(query) চালানো হয়।' },
      { term: 'DELETE', en: 'delete from table where id = \'...\' — always include WHERE clause so you do not wipe the entire table!', bn: 'delete from table where id = \'...\' — WHERE ক্লজ অবশ্যই দিতে হবে নাহলে পুরো টেবিল মুছে যাবে!' }
    ],
    codeExample: {
      filename: 'AdoNetCrud.cs',
      code: `// Slide 12: Core ADO.NET Select & Fill
string sql = @"select * from person;";
SqlConnection sqlcon = new SqlConnection(@"Data Source=.;Initial Catalog=DB;Integrated Security=True");
sqlcon.Open();

SqlCommand sqlcom = new SqlCommand(sql, sqlcon);
SqlDataAdapter sda = new SqlDataAdapter(sqlcom);
DataSet ds = new DataSet();
sda.Fill(ds);

sqlcon.Close();

// Slide 14: Binding DataGridView
private void PopulateGridView(string sql = "select * from table;")
{
    var dt = this.Da.ExecuteQuery(sql);
    this.dgvMain.AutoGenerateColumns = false;
    this.dgvMain.DataSource = dt;
}

// Slide 16: Delete
string query = "delete from table where id = '" + id + "';";
int count = this.Da.ExecuteUpdateQuery(query);`,
      walkthrough: [
        { line: 'SqlConnection sqlcon = new SqlConnection(@"..."); sqlcon.Open();', en: 'Initializes and opens the connection to SQL Server.', bn: 'SQL Server-এর সাথে কানেকশন তৈরি ও ওপেন করে।' },
        { line: 'SqlDataAdapter sda = new SqlDataAdapter(sqlcom); sda.Fill(ds);', en: 'Bridges the command to the disconnected DataSet and populates it.', bn: 'কমান্ড চালিয়ে ডেটাগুলো DataSet-এ ভরে নেয়।' },
        { line: 'sqlcon.Close();', en: 'Always close the database connection to release resources.', bn: 'রিসোর্স ফ্রি করতে কানেকশন অবশ্যই ক্লোজ করতে হবে।' },
        { line: 'int count = this.Da.ExecuteUpdateQuery(query);', en: 'Executes INSERT/UPDATE/DELETE and returns the count of affected rows.', bn: 'INSERT/UPDATE/DELETE চালিয়ে কতগুলো রো পরিবর্তিত হলো তা count-এ রাখে।' }
      ],
      expectedOutput: '[ds filled with person rows; dgvMain displays dt; count = 1 row deleted]',
      outputExplanation: {
        en: 'Data is loaded into ds and bound to dgvMain; DELETE removes the matching row and returns count = 1.',
        bn: 'ds-এ ডেটা লোড হয়ে dgvMain-এ দেখায় এবং DELETE কুয়েরি ১টি রো মুছে count = 1 রিটার্ন করে।'
      }
    },
    practicalUnderstanding: {
      en: 'Watch the SQL single quotes in Slide 15! String/date values (id, title, dtpVal3, cmbVal4) MUST be enclosed in single quotes `\'...\'`, whereas numeric columns (val1, val2) do NOT have single quotes.',
      bn: 'স্লাইড ১৫-এর সিঙ্গেল কোটগুলো খেয়াল করুন! স্ট্রিং বা তারিখ (id, title, date) সিঙ্গেল কোটের (\'...\') ভেতরে থাকে, আর সংখ্যা (val1, val2) কোট ছাড়া থাকে।'
    },
    examNotes: {
      definitions: {
        en: 'CRUD = Create (Insert), Read (Select/Search), Update, Delete.',
        bn: 'CRUD = Create (Insert), Read (Select/Search), Update, Delete।'
      },
      syntax: {
        en: 'SqlConnection -> Open() -> SqlCommand -> SqlDataAdapter -> DataSet -> Fill() -> Close()',
        bn: 'SqlConnection -> Open() -> SqlCommand -> SqlDataAdapter -> DataSet -> Fill() -> Close()'
      },
      commonMistakes: {
        en: 'Forgetting sqlcon.Close(), omitting single quotes around string SQL values, or forgetting WHERE in UPDATE/DELETE!',
        bn: 'sqlcon.Close() ভুলে যাওয়া, স্ট্রিং ভ্যালুতে সিঙ্গেল কোট না দেওয়া, বা UPDATE/DELETE-এ WHERE ক্লজ বাদ দেওয়া।'
      },
      confusedConcepts: {
        en: 'ExecuteQuery (SELECT returning DataTable/DataSet) vs. ExecuteUpdateQuery (INSERT/UPDATE/DELETE returning int affected rows).',
        bn: 'ExecuteQuery (SELECT ডেটা আনে) বনাম ExecuteUpdateQuery (INSERT/UPDATE/DELETE চালিয়ে int সংখ্যা রিটার্ন করে)।'
      },
      likelyQuestions: {
        en: 'Code Writing: Write the 7-line ADO.NET SqlConnection + SqlDataAdapter + DataSet Fill snippet, or a Delete/Insert method.',
        bn: 'Code Writing: SqlConnection + SqlDataAdapter + DataSet.Fill() কোড লেখা, অথবা Insert/Delete মেথড লেখা।'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'In Slide 12, which method loads the retrieved rows into the `DataSet ds` object?',
        bn: 'স্লাইড ১২ অনুযায়ী কোন মেথডটি ডাটাবেজের ডেটাগুলো `DataSet ds`-এর ভেতরে লোড করে?'
      },
      options: ['sqlcon.Load(ds);', 'sda.Fill(ds);', 'sqlcom.ExecuteScalar(ds);', 'ds.Open();'],
      correctIndex: 1,
      explanation: {
        en: 'Slide 12 uses `SqlDataAdapter sda = new SqlDataAdapter(sqlcom);` followed by `sda.Fill(ds);`.',
        bn: 'স্লাইড ১২-এ `SqlDataAdapter sda`-এর মাধ্যমে `sda.Fill(ds);` কল করে ডেটা লোড করা হয়েছে।'
      }
    },
    revisionSummary: {
      en: 'Slide 12 order: SqlConnection -> Open -> SqlCommand -> SqlDataAdapter -> DataSet -> sda.Fill(ds) -> Close. GridView: AutoGenerateColumns = false, DataSource = dt. CRUD: Insert, Update, Delete return int count.',
      bn: 'ক্রম: SqlConnection -> Open -> SqlCommand -> SqlDataAdapter -> DataSet -> Fill -> Close। GridView: AutoGenerateColumns = false, DataSource = dt।'
    }
  },

  // ==========================================================
  // WEEK 13 — LAYERED ARCHITECTURE & PROJECT
  // ==========================================================
  {
    id: 'w13-layered-tiers-vs-layers',
    week: 'Week 13',
    weekLabel: 'Week 13 · Layered Architecture',
    slides: '1–6, 17',
    title: {
      en: 'Layered Architecture Basics, Tiers vs. Layers & Monolithic Applications',
      bn: 'Layered Architecture, Tiers বনাম Layers এবং Monolithic অ্যাপ্লিকেশন'
    },
    intro: {
      en: 'Layered architecture breaks large applications into manageable, isolated logical areas to improve maintainability, testability, and code reuse.',
      bn: 'Layered architecture বড় অ্যাপ্লিকেশনকে ছোট, পরিচালনযোগ্য ও আলাদা আলাদা অংশে ভাগ করে, যাতে কোড মেইনটেইন, টেস্ট ও পুনঃব্যবহার করা সহজ হয়।'
    },
    enExplanation: 'From Slides 4–6 & 17: Although "tiers" and "layers" are often used interchangeably in casual speech, they have a critical architectural difference: Layers are LOGICAL separations of concerns within your code (Data Layer, Business Layer, Service Layer, Application Layer), whereas Tiers refer to the PHYSICAL locations/boundaries where your codebase runs (e.g., physical client machine and physical server machine). You can run multiple layers on one tier or distribute layers across tiers. In contrast, a Monolithic Application (Slide 17) is an N-tier application where N = 1—a single unit of deployment with NO logical or physical separation of concerns, where UI, Business Logic, Data Access Logic, and Data sit in one assembly (example: Microsoft Access Database).',
    bnExplanation: 'স্লাইড ৪–৬ ও ১৭ অনুযায়ী: অনেকেই Tier এবং Layer একই অর্থে ব্যবহার করলেও সফটওয়্যার আর্কিটেকচারে এদের বড় পার্থক্য রয়েছে। Layer হলো কোডের লজিক্যাল বিভাজন (Data Layer, Business Layer, Service Layer, Application Layer), আর Tier হলো ফিজিক্যাল অবস্থান বা বাউন্ডারি যেখানে কোড রান করে (যেমন ফিজিক্যাল ক্লায়েন্ট ও ফিজিক্যাল সার্ভার)। অন্যদিকে Monolithic Application (স্লাইড ১৭) হলো N=1 আর্কিটেকচার—একটি মাত্র ডিপ্লয়মেন্ট ইউনিট যেখানে কোনো লজিক্যাল বা ফিজিক্যাল বিভাজন নেই (উদাহরণ: Microsoft Access Database)।',
    technicalDetails: [
      { term: 'Layered Architecture', en: 'Breaks large apps into manageable areas with minimal direct influence on other layers.', bn: 'বড় সফটওয়্যারকে আলাদা দায়িত্বপূর্ণ অংশে ভাগ করে যাতে এক অংশের পরিবর্তনে অন্য অংশে প্রভাব না পড়ে।' },
      { term: 'Tier (Physical)', en: 'Physical location/boundary where code runs (e.g., Client machine vs. Server machine).', bn: 'ফিজিক্যাল বাউন্ডারি বা মেশিন যেখানে কোড রান করে (ক্লায়েন্ট বনাম সার্ভার)।' },
      { term: 'Layer (Logical)', en: 'Logical separation of concerns in code: Data, Business, Service, Application layers.', bn: 'কোডের ভেতরে দায়িত্বের লজিক্যাল বিভাজন: Data, Business, Service, Application লেয়ার।' },
      { term: 'Monolithic Application', en: 'N-tier where N=1; single deployment unit; no logical/physical separation (e.g., MS Access).', bn: 'N=1 অ্যাপ্লিকেশন; একটাই অ্যাসেম্বলি; কোনো বিভাজন নেই (উদাহরণ: Microsoft Access)।' }
    ],
    codeExample: {
      filename: 'TierVsLayerConcept.cs',
      code: `// Conceptual contrast (Slides 5, 6, 17):
// 1. MONOLITHIC (N = 1, single assembly, no separation):
//    UI + Business Rules + SQL Queries all mixed inside Form1.cs!

// 2. LAYERED (Logical separation of concerns):
namespace PresentationLayer { /* WinForms UI only */ }
namespace BusinessLogicLayer { /* Validation & Business Rules */ }
namespace DataAccessLayer   { /* SQL / Entities / DB access */ }
namespace ServiceLayer      { /* Shared helpers & external APIs */ }`,
      walkthrough: [
        { line: 'Monolithic (N = 1)', en: 'Everything compiled into one single unit with tight coupling.', bn: 'সব কোড এক অ্যাসেম্বলিতে গাদাগাদি করে থাকে।' },
        { line: 'namespace PresentationLayer ... DataAccessLayer', en: 'Logical layers cleanly isolate UI, business rules, data access, and services.', bn: 'লজিক্যাল লেয়ারগুলো UI, বিজনেস লজিক, ডেটা অ্যাক্সেস ও সার্ভিসকে আলাদা করে।' }
      ],
      expectedOutput: '[Logical Layers = Code Organization | Physical Tiers = Deployment Machines]',
      outputExplanation: {
        en: 'Remember the one-line distinction: Layers = Logical, Tiers = Physical.',
        bn: 'এক লাইনে মনে রাখুন: Layers = লজিক্যাল, Tiers = ফিজিক্যাল।'
      }
    },
    practicalUnderstanding: {
      en: 'A 3-layer C# desktop app (Presentation + BLL + DAL) running on your laptop talking to a remote SQL Server is 3 Logical Layers deployed across 2 Physical Tiers (Laptop Client + DB Server)!',
      bn: 'আপনার ল্যাপটপে চলা ৩-লেয়ারের C# অ্যাপ যদি আলাদা একটি SQL Server মেশিনের সাথে কথা বলে, তবে সেখানে ৩টি লজিক্যাল Layer কিন্তু ২টি ফিজিক্যাল Tier আছে!'
    },
    examNotes: {
      definitions: {
        en: 'Layer = logical separation of concerns. Tier = physical location separated by physical boundaries. Monolithic = N=1, single deployment unit.',
        bn: 'Layer = লজিক্যাল বিভাজন। Tier = ফিজিক্যাল বাউন্ডারি। Monolithic = N=1, একক ডিপ্লয়মেন্ট ইউনিট।'
      },
      syntax: {
        en: '4 Common Layers: Data Layer (with Entity Layer), Business Layer, Service Layer, Application Layer.',
        bn: '৪টি সাধারণ লেয়ার: Data, Business, Service, Application।'
      },
      commonMistakes: {
        en: 'Reversing Tier and Layer definitions on exams (remember: T = Physical Topology/machines, L = Logical code).',
        bn: 'পরীক্ষায় Tier আর Layer উল্টো করে লেখা (মনে রাখুন: L = Logical = Layer)।'
      },
      confusedConcepts: {
        en: 'Layered vs. Monolithic (Slide 17 diagram shows UI -> Business -> Data Access -> Data all inside one assembly).',
        bn: 'Layered বনাম Monolithic (একক অ্যাসেম্বলি)।'
      },
      likelyQuestions: {
        en: 'MCQ & Short Q: Differentiate Tier vs. Layer; What is N in a Monolithic app? Give an example (Microsoft Access).',
        bn: 'MCQ: Tier বনাম Layer পার্থক্য; Monolithic-এ N-এর মান কত? উদাহরণ কী (Microsoft Access)?'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'Which statement correctly distinguishes Layers from Tiers?',
        bn: 'Layer এবং Tier-এর মধ্যে কোন পার্থক্যটি সঠিক?'
      },
      options: [
        'Layers are physical servers; Tiers are C# namespaces',
        'Layers are logical separations of concerns; Tiers are separated by physical boundaries',
        'Both mean N = 1 monolithic deployment',
        'Tiers cannot contain any layers'
      ],
      correctIndex: 1,
      explanation: {
        en: 'Slides 4–6 state: Layers apply to the logical structure of the application, whereas Tiers refer to the physical structure/boundaries.',
        bn: 'স্লাইড ৪–৬ অনুযায়ী Layer হলো লজিক্যাল স্ট্রাকচার এবং Tier হলো ফিজিক্যাল বাউন্ডারি।'
      }
    },
    revisionSummary: {
      en: 'Layers = Logical separation (Data, Business, Service, Application). Tiers = Physical boundaries (client/server). Monolithic = N=1, single unit of deployment (e.g., MS Access).',
      bn: 'Layers = লজিক্যাল বিভাজন। Tiers = ফিজিক্যাল বাউন্ডারি। Monolithic = N=1, একক অ্যাসেম্বলি (MS Access)।'
    }
  },

  {
    id: 'w13-four-layers-and-pros-cons',
    week: 'Week 13',
    weekLabel: 'Week 13 · Layered Architecture',
    slides: '7–16',
    title: {
      en: 'The Four Layers, Architecture Diagrams, Advantages & Disadvantages',
      bn: 'চারটি লেয়ারের বিস্তারিত, ডায়াগ্রাম, সুবিধা এবং অসুবিধা'
    },
    intro: {
      en: 'Each layer in a layered system has a single, well-defined responsibility—and architects must weigh maintainability benefits against complexity and performance trade-offs.',
      bn: 'লেয়ার্ড সিস্টেমের প্রতিটি লেয়ারের আলাদা নির্দিষ্ট দায়িত্ব থাকে—এবং আর্কিটেকচার বাছাইয়ের সময় এর সুবিধা ও অসুবিধাগুলো বিবেচনা করতে হয়।'
    },
    enExplanation: 'From Slides 7–16: (1) Data Layer (DAL / Data Abstraction Layer): encapsulates all access to databases (SQL Server, MySQL) or XML; often incorporates the Entity Layer (classes mapping DB tables to the system). (2) Business Layer (Business Abstraction Layer / Domain Layer): encapsulates all business rules and validation for the problem domain. (3) Service Layer (Framework Layer): abstracts communication between services (web services, WCF, Web API, 3rd-party APIs) with consistent send/receive/error handling. (4) Application Layer (Presentation Layer): responsible for UI and hosting environment (web app/server for web; desktop client/OS for desktop). Choosing an architecture (Slide 14): ask how many tiers, if heavily data-driven, or if complex domain rules exist—small apps might not need layered architecture. Advantages (Slide 15): Reuse (entire DAL reusable), Team Segmentation, Maintainability, Isolated changes (DB change only affects DAL; BL change only affects BL), Looser coupling, More physical deployment options. Disadvantages (Slide 16): Adding servers can reduce raw speed vs. in-process on a single machine, more complex design, higher team skill/experience required, more complex deployment. (Note: Slide 16 also lists loose coupling allowing independent changes under its bullets, though conceptually it is an advantage also on Slide 15.)',
    bnExplanation: 'স্লাইড ৭–১৬ অনুযায়ী: (১) Data Layer (DAL): ডাটাবেজ (SQL Server, MySQL) বা XML অ্যাক্সেস এনক্যাপসুলেট করে; এতে Entity Layer থাকে যা DB টেবিলকে ক্লাসে ম্যাপ করে। (২) Business Layer (Domain Layer): সব বিজনেস লজিক ও ভ্যালিডেশন নিয়ম রাখে। (৩) Service Layer (Framework Layer): ওয়েব সার্ভিস, WCF, Web API বা থার্ড-পার্টি API যোগাযোগ ও এরর হ্যান্ডলিং করে। (৪) Application Layer (Presentation Layer): ইউজার ইন্টারফেস (UI) ও হোস্টিং পরিচালনা করে। সুবিধা (স্লাইড ১৫): পুনঃব্যবহার (DAL), টিম ভাগ করে কাজ করা, সহজ মেইনটেন্যান্স, এক লেয়ারের পরিবর্তনে অন্য লেয়ারে প্রভাব না পড়া, Loose coupling। অসুবিধা (স্লাইড ১৬): একাধিক সার্ভারে নেটওয়ার্ক ওভারহেডের কারণে এক মেশিনের in-process-এর চেয়ে স্পিড কম হতে পারে, জটিল ডিজাইন, দক্ষ টিম প্রয়োজন এবং জটিল ডিপ্লয়মেন্ট।',
    technicalDetails: [
      { term: 'Data Layer (DAL + Entity)', en: 'Encapsulates DB/XML access; Entity Layer maps DB tables to C# classes.', bn: 'DB/XML অ্যাক্সেস রাখে; Entity Layer ডাটাবেজ টেবিলকে C# ক্লাসে ম্যাপ করে।' },
      { term: 'Business Layer (Domain)', en: 'Business Abstraction Layer / Domain Layer — holds all business rules and validations.', bn: 'বিজনেস রুলস ও ভ্যালিডেশন এনক্যাপসুলেট করে।' },
      { term: 'Service Layer (Framework)', en: 'Abstracts Web Services, WCF, Web API, 3rd-party APIs; consistent send/receive/error handling.', bn: 'ওয়েব সার্ভিস ও থার্ড-পার্টি API যোগাযোগ সহজ করে।' },
      { term: 'Application Layer (Presentation)', en: 'User interface + host environment (Desktop client & OS, or Web app & Web server).', bn: 'ইউজার ইন্টারফেস এবং হোস্টিং পরিবেশ পরিচালনা করে।' }
    ],
    codeExample: {
      filename: 'FourLayersFlow.cs',
      code: `// Entity (Data Layer - maps DB table)
public class StudentEntity { public int Id { get; set; } public string Name { get; set; } }

// Data Access Layer (DAL)
public class StudentDAL
{
    public bool InsertStudent(StudentEntity s) { /* SQL INSERT via ADO.NET */ return true; }
}

// Business Logic Layer (Domain Layer)
public class StudentBLL
{
    private StudentDAL dal = new StudentDAL();
    public string Register(StudentEntity s)
    {
        if (string.IsNullOrWhiteSpace(s.Name)) return "Invalid Name";
        return dal.InsertStudent(s) ? "Saved" : "Failed";
    }
}`,
      walkthrough: [
        { line: 'public class StudentEntity', en: 'Entity Layer class mapping the Student database table columns.', bn: 'Entity Layer ক্লাস যা ডাটাবেজ টেবিলের কলামগুলো ম্যাপ করে।' },
        { line: 'public class StudentDAL', en: 'Data Access Layer isolates all SQL/ADO.NET code.', bn: 'DAL ক্লাস সমস্ত SQL/ADO.NET কোড আলাদা করে রাখে।' },
        { line: 'public class StudentBLL', en: 'Business Layer enforces validation ("Invalid Name") before calling DAL.', bn: 'Business Layer ভ্যালিডেশন চেক করে তারপর DAL কল করে।' }
      ],
      expectedOutput: '[Register("") -> "Invalid Name" | Register("Nishan") -> "Saved"]',
      outputExplanation: {
        en: 'Business rules run in StudentBLL; database code stays isolated in StudentDAL; the UI Form only calls StudentBLL.',
        bn: 'বিজনেস রুল চলে StudentBLL-এ, ডাটাবেজ কোড থাকে StudentDAL-এ, আর UI ফর্ম শুধু StudentBLL কল করে।'
      }
    },
    practicalUnderstanding: {
      en: 'If your university switches from SQL Server to MySQL tomorrow, you ONLY update the Data Access Layer (DAL)—your Forms (Presentation) and validation rules (BLL) stay untouched!',
      bn: 'যদি আগামীকাল আপনার ডাটাবেজ SQL Server থেকে MySQL-এ বদলাতে হয়, তবে শুধু DAL পরিবর্তন করলেই চলবে—Presentation বা Business Layer-এ হাত দিতে হবে না!'
    },
    examNotes: {
      definitions: {
        en: 'Alternate names to memorize: Data = DAL; Business = Domain / BAL; Service = Framework Layer; Application = Presentation Layer.',
        bn: 'বিকল্প নামগুলো মুখস্থ রাখুন: Data = DAL; Business = Domain; Service = Framework; Application = Presentation।'
      },
      syntax: {
        en: '3 Designer Questions (Slide 14): How many tiers? Heavily data-driven? Complex domain/business rules?',
        bn: 'ডিজাইনারের ৩টি প্রশ্ন (স্লাইড ১৪): কয়টি tier? ডেটা-ড্রিভেন কিনা? জটিল বিজনেস রুল আছে কিনা?'
      },
      commonMistakes: {
        en: 'Putting SQL queries directly inside Button_Click in the Presentation Layer—this violates layered architecture!',
        bn: 'Presentation Layer-এর Button_Click-এর ভেতরে সরাসরি SQL কুয়েরি লেখা—এটি লেয়ার্ড আর্কিটেকচারের নিয়ম ভঙ্গ করে!'
      },
      confusedConcepts: {
        en: 'Service Layer (abstracts external APIs/WCF/Web API & cross-layer helpers) vs. Business Layer (core domain rules).',
        bn: 'Service Layer (API/হেল্পার যোগাযোগ) বনাম Business Layer (মূল ডোমেইন লজিক)।'
      },
      likelyQuestions: {
        en: 'MCQ: Alternate names for each of the 4 layers; Advantages vs Disadvantages; When is layered architecture unnecessary? (Small apps)',
        bn: 'MCQ: ৪টি লেয়ারের বিকল্প নাম; সুবিধা ও অসুবিধা; ছোট অ্যাপে কি লেয়ার্ড আর্কিটেকচার জরুরি? (না)'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'If a change is made ONLY to the Database schema, which layer should be affected in a well-designed Layered Architecture?',
        bn: 'ডাটাবেজে কোনো পরিবর্তন করলে একটি ভালো Layered Architecture-এ কোন লেয়ারটি প্রভাবিত হওয়া উচিত?'
      },
      options: ['Only the Presentation Layer', 'Only the Data Access Layer (DAL)', 'Only the Service Layer', 'Every single layer equally'],
      correctIndex: 1,
      explanation: {
        en: 'Slide 15 states: "If a change is made with Database it will only affect DAL. If change is BL it will only affect BL."',
        bn: 'স্লাইড ১৫ অনুযায়ী ডাটাবেজ পরিবর্তন হলে শুধু DAL এবং বিজনেস লজিক পরিবর্তন হলে শুধু BL প্রভাবিত হবে।'
      }
    },
    revisionSummary: {
      en: '4 Layers: Data (DAL + Entity), Business (Domain/BAL), Service (Framework), Application (Presentation). Pros: Reuse, Team Split, Maintainability, Isolation, Loose Coupling. Cons: Complexity, Skills, Deployment, In-process speed trade-off.',
      bn: '৪ লেয়ার: Data (DAL), Business (Domain), Service (Framework), Application (Presentation)। ছোট অ্যাপে নাও লাগতে পারে।'
    }
  },

  {
    id: 'w13-vs-setup-and-project',
    week: 'Week 13',
    weekLabel: 'Week 13 · Layered Architecture',
    slides: '18–25',
    title: {
      en: 'Multi-Project Visual Studio Setup, Layer Reference Rules & Term Project Proposal',
      bn: 'মাল্টি-প্রজেক্ট Visual Studio সেটআপ, রেফারেন্স নিয়মাবলী ও টার্ম প্রজেক্ট প্রপোজাল'
    },
    intro: {
      en: 'In Visual Studio, a layered C# desktop application is structured as one Solution containing four separate projects connected by strict dependency references.',
      bn: 'Visual Studio-তে একটি লেয়ার্ড C# ডেস্কটপ অ্যাপ্লিকেশন একটি Solution-এর ভেতরে চারটি আলাদা প্রজেক্ট দিয়ে সাজানো হয় এবং কঠোর রেফারেন্স নিয়মে যুক্ত করা হয়।'
    },
    enExplanation: 'From Slides 18–25: Create a Windows Forms project (`PresentationLayer`), then add 3 Class Library projects to the same Solution: `BusinessLogicLayer` (`Logic.cs`), `DataAccessLayer` (`Data.cs`), and `ServiceLayer` (`Class1.cs`). Slide 23 ("Common Rules to practice"): (1) Data Access Layer contains entity classes & objects to communicate with the DB; (2) Service Layer contains properties & helper classes to communicate with all layers; (3) Presentation Layer has NO direct interaction with the database; (4) Reference rules: add reference of BLL to Presentation Layer, DAL to Business Logic Layer, and Service Layer to ALL other layers. Slide 25 (Project Proposal Form): define Group Members, Project Title, Entities & Attributes, User Roles & Features, User Stories (Use Feature Name, Actor, Feature Story), Data Dictionary (Key, Name, Data Type, Length, Nullable), and fulfill all Requirements: >=2 types of User, One Complete Repository, Database Connection, Search Option for all users, Use of delegates, OOP Principles, Database CRUD operations, and All Forms MUST be connected.',
    bnExplanation: 'স্লাইড ১৮–২৫ অনুযায়ী: প্রথমে একটি Windows Forms প্রজেক্ট (`PresentationLayer`) তৈরি করে একই Solution-এ আরও ৩টি ক্লাস লাইব্রেরি প্রজেক্ট যোগ করতে হয়: `BusinessLogicLayer`, `DataAccessLayer`, এবং `ServiceLayer`। স্লাইড ২৩-এর নিয়মাবলী: (১) DAL-এ এন্টিটি ক্লাস ও ডাটাবেজ কমিউনিকেশন থাকবে; (২) Service Layer-এ প্রোপার্টি ও হেল্পার ক্লাস থাকবে যা সবার সাথে যোগাযোগের মাধ্যম; (৩) Presentation Layer সরাসরি ডাটাবেজের সাথে কথা বলবে না; (৪) রেফারেন্স নিয়ম: Presentation-এ BLL, BLL-এ DAL, এবং বাকি সব লেয়ারে Service Layer-এর রেফারেন্স যোগ করতে হবে। স্লাইড ২৫-এ টার্ম প্রজেক্ট প্রপোজালের নিয়ম, User Story, Data Dictionary ও বাধ্যতামূলক রিকোয়ারমেন্টগুলো দেওয়া আছে।',
    technicalDetails: [
      { term: '4 Solution Projects', en: 'PresentationLayer (WinForms) + BusinessLogicLayer + DataAccessLayer + ServiceLayer (Class Libraries).', bn: 'একই Solution-এ ৪টি প্রজেক্ট: PresentationLayer, BusinessLogicLayer, DataAccessLayer, ServiceLayer।' },
      { term: 'Reference Chain (Slide 23)', en: 'BLL -> PresentationLayer | DAL -> BusinessLogicLayer | ServiceLayer -> ALL other layers.', bn: 'BLL -> Presentation | DAL -> BLL | ServiceLayer -> বাকি সব লেয়ারে।' },
      { term: 'No Direct DB from UI', en: 'Presentation Layer NEVER interacts directly with the database.', bn: 'Presentation Layer কখনোই সরাসরি ডাটাবেজের সাথে যুক্ত হবে না।' },
      { term: 'Project Proposal Essentials', en: 'Entities/Attributes, User Stories, Data Dictionary (Key/Name/Type/Length/Nullable), >=2 User Types, CRUD, Search, Delegates, OOP.', bn: 'Entities, User Stories, Data Dictionary, কমপক্ষে ২ ইউজার, CRUD, Search, Delegates, OOP ও সব ফর্ম কানেক্টেড।' }
    ],
    codeExample: {
      filename: 'LayerReferences.cs',
      code: `// Slide 23 Reference Chain in Visual Studio:
// PresentationLayer  --references-->  BusinessLogicLayer, ServiceLayer
// BusinessLogicLayer --references-->  DataAccessLayer, ServiceLayer
// DataAccessLayer    --references-->  ServiceLayer

namespace PresentationLayer
{
    using BusinessLogicLayer;
    using ServiceLayer;

    public class MainFormLogic
    {
        private Logic bll = new Logic(); // Calls BLL, NEVER DataAccessLayer directly!
        public string SaveUser(string name) => bll.ProcessAndSave(name);
    }
}`,
      walkthrough: [
        { line: 'using BusinessLogicLayer; using ServiceLayer;', en: 'PresentationLayer references BLL and ServiceLayer only—NOT DataAccessLayer.', bn: 'PresentationLayer শুধু BLL ও ServiceLayer রেফারেন্স করে, DAL নয়।' },
        { line: 'private Logic bll = new Logic();', en: 'All UI actions pass through BLL before reaching DAL.', bn: 'UI-এর সব রিকোয়েস্ট BLL হয়ে DAL-এ যায়।' }
      ],
      expectedOutput: '[Clean Dependency Flow: Presentation -> BLL -> DAL (with ServiceLayer shared across all)]',
      outputExplanation: {
        en: 'Following this exact reference graph avoids circular dependencies and keeps the UI completely decoupled from SQL.',
        bn: 'এই রেফারেন্স নিয়ম মানলে circular dependency হয় না এবং UI সম্পূর্ণভাবে SQL থেকে আলাদা থাকে।'
      }
    },
    practicalUnderstanding: {
      en: 'Think of ServiceLayer as the shared "language/toolbox" every project can read, while requests strictly flow downward: Presentation -> BLL -> DAL -> SQL Server.',
      bn: 'ServiceLayer হলো সবার কমন হেল্পার বক্স, আর কাজের ফ্লো সবসময় ওপর থেকে নিচে নামে: Presentation -> BLL -> DAL -> SQL Server।'
    },
    examNotes: {
      definitions: {
        en: 'Slide 23 exact rules: DAL = entities & DB; Service = properties/helpers & communication mode; Presentation = no direct DB.',
        bn: 'স্লাইড ২৩: DAL = এন্টিটি ও DB; Service = প্রোপার্টি/হেল্পার; Presentation = সরাসরি DB নয়।'
      },
      syntax: {
        en: 'References: BLL -> Presentation, DAL -> BLL, Service -> All other layers.',
        bn: 'রেফারেন্স: BLL -> Presentation, DAL -> BLL, Service -> সব লেয়ারে।'
      },
      commonMistakes: {
        en: 'Adding a reference of DataAccessLayer directly to PresentationLayer, or creating a circular reference (BLL referencing Presentation).',
        bn: 'Presentation-এ সরাসরি DAL রেফারেন্স করা, বা BLL-এ Presentation রেফারেন্স করে circular dependency বানানো।'
      },
      confusedConcepts: {
        en: 'User Story (Use Feature Name, Actor, Feature Story) vs. Data Dictionary (Key, Name, Data Type, Length, Nullable).',
        bn: 'User Story (ফিচার ও অ্যাক্টর) বনাম Data Dictionary (ডাটাবেজ টেবিলের কলাম স্পেসিফিকেশন)।'
      },
      likelyQuestions: {
        en: 'MCQ & Error Tracing: Spotting a Presentation -> DAL violation; Listing the 4 Visual Studio projects and their reference rules.',
        bn: 'MCQ ও Error Tracing: Presentation থেকে সরাসরি DAL কল করার ভুল ধরা; ৪টি প্রজেক্টের রেফারেন্স নিয়ম।'
      }
    },
    knowledgeCheck: {
      question: {
        en: 'According to Slide 23, which layer must be referenced by ALL other layers in the solution?',
        bn: 'স্লাইড ২৩ অনুযায়ী কোন লেয়ারটির রেফারেন্স সলিউশনের বাকি সব লেয়ারে যোগ করতে হয়?'
      },
      options: ['Presentation Layer', 'Business Logic Layer', 'Data Access Layer', 'Service Layer'],
      correctIndex: 3,
      explanation: {
        en: 'Slide 23 states: "Add a reference of the Business Logic Layer to Presentation Layer and Data Access Layer to the Business Logic Layer and Service Layer to all other layers."',
        bn: 'স্লাইড ২৩ অনুযায়ী Service Layer-এর রেফারেন্স বাকি সব লেয়ারে যোগ করতে হয়।'
      }
    },
    revisionSummary: {
      en: '4 Projects: PresentationLayer, BusinessLogicLayer, DataAccessLayer, ServiceLayer. Rules: No direct UI->DB; Refs: BLL->UI, DAL->BLL, Service->All. Proposal: Entities, User Stories, Data Dictionary, >=2 users, CRUD, Search, Delegates, OOP.',
      bn: '৪ প্রজেক্ট: Presentation, BLL, DAL, Service। নিয়ম: UI->DB সরাসরি নয়; রেফারেন্স: BLL->UI, DAL->BLL, Service->সব।'
    }
  }
];

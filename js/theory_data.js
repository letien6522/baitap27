const javaCurriculum = [
  {
    chapterId: 1,
    chapterTitle: "Chương 1: Tổng quan Java & Cú pháp cơ bản",
    summary: "Kiến trúc JVM, JRE, JDK; biến, kiểu dữ liệu nguyên thủy, toán tử số học/logic và cấu trúc điều khiển rẽ nhánh if-else, switch, vòng lặp for/while.",
    exercises: [
      {
        level: "Mức 1: Dễ",
        levelClass: "badge-level-easy",
        title: "Tính chu vi và diện tích hình chữ nhật",
        desc: "Nhập 2 số a và b. In chu vi = 2*(a+b) và diện tích = a*b.",
        solution: `import java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double a = sc.nextDouble(), b = sc.nextDouble();\n        System.out.println("Chu vi: " + (2 * (a + b)));\n        System.out.println("Dien tich: " + (a * b));\n    }\n}`
      },
      {
        level: "Mức 2: Trung bình",
        levelClass: "badge-level-medium",
        title: "Kiểm tra số nguyên tố",
        desc: "Nhập số nguyên n. Xuất YES nếu là số nguyên tố, ngược lại NO.",
        solution: `import java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        if (n < 2) { System.out.println("NO"); return; }\n        boolean ok = true;\n        for (int i = 2; i * i <= n; i++) {\n            if (n % i == 0) { ok = false; break; }\n        }\n        System.out.println(ok ? "YES" : "NO");\n    }\n}`
      },
      {
        level: "Mức 3: Khó",
        levelClass: "badge-level-hard",
        title: "Đổi cơ số 10 sang cơ số 2 (Nhị phân)",
        desc: "Nhập số n hệ thập phân, xuất biểu diễn nhị phân tương ứng.",
        solution: `import java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(Integer.toBinaryString(n));\n    }\n}`
      },
      {
        level: "Mức 4: Nâng cao",
        levelClass: "badge-level-expert",
        title: "Giải phương trình bậc hai tổng quát",
        desc: "Giải phương trình ax^2 + bx + c = 0 xét nghiệm vô số, vô nghiệm và 2 nghiệm phân biệt.",
        solution: `import java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double a = sc.nextDouble(), b = sc.nextDouble(), c = sc.nextDouble();\n        if (a == 0) { System.out.println(b == 0 ? (c == 0 ? "Vo so nghiem" : "Vo nghiem") : ("x = " + (-c / b))); return; }\n        double delta = b * b - 4 * a * c;\n        if (delta < 0) System.out.println("Vo nghiem");\n        else if (delta == 0) System.out.printf("x = %.2f\\n", -b / (2 * a));\n        else System.out.printf("x1 = %.2f, x2 = %.2f\\n", (-b + Math.sqrt(delta)) / (2 * a), (-b - Math.sqrt(delta)) / (2 * a));\n    }\n}`
      }
    ]
  },
  {
    chapterId: 2,
    chapterTitle: "Chương 2: Lập trình Hướng đối tượng (OOP) cơ bản",
    summary: "Định nghĩa Class & Object, Constructor, Encapsulation, Getter & Setter, các phạm vi truy cập private, public, protected.",
    exercises: [
      {
        level: "Mức 1: Dễ",
        levelClass: "badge-level-easy",
        title: "Lớp Hình chữ nhật (Rectangle)",
        desc: "Khai báo thuộc tính length, width, constructor và phương thức getArea().",
        solution: `class Rectangle {\n    private double length, width;\n    public Rectangle(double l, double w) { this.length = l; this.width = w; }\n    public double getArea() { return length * width; }\n}`
      },
      {
        level: "Mức 2: Trung bình",
        levelClass: "badge-level-medium",
        title: "Quản lý Sinh viên (Student Rank)",
        desc: "Phân loại học lực dựa trên GPA: Xuất sắc (>=9.0), Giỏi (>=8.0), Khá (>=6.5), Trung bình (<6.5).",
        solution: `class Student {\n    private String id, name;\n    private double gpa;\n    public Student(String id, String name, double gpa) { this.id = id; this.name = name; this.gpa = gpa; }\n    public String getRank() {\n        return gpa >= 9.0 ? "Xuat sac" : gpa >= 8.0 ? "Gioi" : gpa >= 6.5 ? "Kha" : "Trung binh";\n    }\n}`
      },
      {
        level: "Mức 3: Khó",
        levelClass: "badge-level-hard",
        title: "Lớp Phân số (Fraction) & Rút gọn",
        desc: "Thực hiện phép cộng hai phân số và tự động rút gọn bằng ước chung lớn nhất (UCLN).",
        solution: `class Fraction {\n    private int tu, mau;\n    public Fraction(int t, int m) { this.tu = t; this.mau = m; simplify(); }\n    private int gcd(int a, int b) { return b == 0 ? Math.abs(a) : gcd(b, a % b); }\n    private void simplify() { int g = gcd(tu, mau); tu /= g; mau /= g; }\n}`
      },
      {
        level: "Mức 4: Nâng cao",
        levelClass: "badge-level-expert",
        title: "Quản lý Tài khoản Ngân hàng (BankAccount)",
        desc: "Đóng gói an toàn tài khoản với các giao dịch nạp, rút tiền có kiểm tra số dư tối thiểu.",
        solution: `class BankAccount {\n    private double balance;\n    public boolean withdraw(double amount) {\n        if (amount <= balance && amount > 0) { balance -= amount; return true; }\n        return false;\n    }\n}`
      }
    ]
  },
  {
    chapterId: 3,
    chapterTitle: "Chương 3: Kế thừa (Inheritance) & Đa hình (Polymorphism)",
    summary: "Sử dụng từ khóa extends, super, ghi đè (Overriding), nạp chồng (Overloading), Abstract Class và Interface.",
    exercises: [
      {
        level: "Mức 1: Dễ",
        levelClass: "badge-level-easy",
        title: "Kế thừa Person -> Student",
        desc: "Lớp Person có tên, năm sinh. Lớp Student kế thừa và bổ sung thêm mã số sinh viên.",
        solution: `class Person { protected String name; }\nclass Student extends Person { private String studentId; }`
      },
      {
        level: "Mức 2: Trung bình",
        levelClass: "badge-level-medium",
        title: "Lớp trừu tượng Shape (Hình học)",
        desc: "Khai báo abstract calculateArea() và triển khai trong Circle và Rectangle.",
        solution: `abstract class Shape { public abstract double calculateArea(); }\nclass Circle extends Shape {\n    private double r;\n    public Circle(double r) { this.r = r; }\n    @Override public double calculateArea() { return Math.PI * r * r; }\n}`
      },
      {
        level: "Mức 3: Khó",
        levelClass: "badge-level-hard",
        title: "Interface Payable cho tính lương nhân viên",
        desc: "Định nghĩa phương thức getPaymentAmount() cho FullTime và PartTime Employee.",
        solution: `interface Payable { double getPaymentAmount(); }\nclass FullTime implements Payable { public double getPaymentAmount() { return 15000000; } }`
      },
      {
        level: "Mức 4: Nâng cao",
        levelClass: "badge-level-expert",
        title: "Mô hình Factory Pattern khởi tạo đối tượng",
        desc: "Áp dụng thiết kế phần mềm để tạo phương tiện Car, Bike dựa trên tham số đầu vào.",
        solution: `interface Vehicle { void drive(); }\nclass Car implements Vehicle { public void drive() { System.out.println("Car"); } }`
      }
    ]
  },
  {
    chapterId: 4,
    chapterTitle: "Chương 4: Mảng, Chuỗi & Biểu thức chính quy (Regex)",
    summary: "Thao tác mảng một chiều, mảng 2 chiều; String, StringBuilder và kỹ thuật so khớp khuôn mẫu Regex.",
    exercises: [
      {
        level: "Mức 1: Dễ",
        levelClass: "badge-level-easy",
        title: "Đếm số nguyên âm trong chuỗi",
        desc: "Nhập một chuỗi ký tự, đếm các ký tự nguyên âm a, e, i, o, u.",
        solution: `import java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.nextLine().toLowerCase();\n        int cnt = 0;\n        for (char c : s.toCharArray()) if ("aeiou".indexOf(c) != -1) cnt++;\n        System.out.println(cnt);\n    }\n}`
      },
      {
        level: "Mức 2: Trung bình",
        levelClass: "badge-level-medium",
        title: "Kiểm tra định dạng Email hợp lệ",
        desc: "Dùng regex kiểm tra cấu trúc email chuẩn có dạng user@domain.com.",
        solution: `import java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String email = sc.nextLine();\n        System.out.println(email.matches("^[\\\\w.-]+@[\\\\w.-]+\\\\.[a-zA-Z]{2,}$") ? "VALID" : "INVALID");\n    }\n}`
      },
      {
        level: "Mức 3: Khó",
        levelClass: "badge-level-hard",
        title: "Chuẩn hóa định dạng Họ và Tên",
        desc: "Xóa khoảng trắng thừa, viết hoa chữ cái đầu mỗi từ.",
        solution: `import java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String[] w = sc.nextLine().trim().split("\\\\s+");\n        StringBuilder sb = new StringBuilder();\n        for (String item : w) sb.append(Character.toUpperCase(item.charAt(0))).append(item.substring(1).toLowerCase()).append(" ");\n        System.out.println(sb.toString().trim());\n    }\n}`
      },
      {
        level: "Mức 4: Nâng cao",
        levelClass: "badge-level-expert",
        title: "Nén chuỗi ký tự liên tiếp lặp lại",
        desc: "Biến đổi chuỗi lặp 'aaabbc' thành dạng 'a3b2c1'.",
        solution: `import java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        StringBuilder sb = new StringBuilder();\n        int count = 1;\n        for (int i = 0; i < s.length(); i++) {\n            if (i + 1 < s.length() && s.charAt(i) == s.charAt(i + 1)) count++;\n            else { sb.append(s.charAt(i)).append(count); count = 1; }\n        }\n        System.out.println(sb.toString());\n    }\n}`
      }
    ]
  },
  {
    chapterId: 5,
    chapterTitle: "Chương 5: Java Collections Framework & Generics",
    summary: "Cấu trúc dữ liệu nâng cao List (ArrayList, LinkedList), Set (HashSet, TreeSet), Map (HashMap) và Comparator.",
    exercises: [
      {
        level: "Mức 1: Dễ",
        levelClass: "badge-level-easy",
        title: "Loại bỏ phần tử trùng lặp dùng Set",
        desc: "Nhập n số nguyên và xuất ra các số khác nhau theo thứ tự tăng dần.",
        solution: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        Set<Integer> set = new TreeSet<>();\n        for (int i = 0; i < n; i++) set.add(sc.nextInt());\n        for (int x : set) System.out.print(x + " ");\n    }\n}`
      },
      {
        level: "Mức 2: Trung bình",
        levelClass: "badge-level-medium",
        title: "Đếm tần suất xuất hiện của từ với HashMap",
        desc: "Nhập một văn bản, xuất danh sách từng từ và số lần xuất hiện tương ứng.",
        solution: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String[] words = sc.nextLine().toLowerCase().split("\\\\s+");\n        Map<String, Integer> map = new HashMap<>();\n        for (String w : words) map.put(w, map.getOrDefault(w, 0) + 1);\n        map.forEach((k, v) -> System.out.println(k + ": " + v));\n    }\n}`
      },
      {
        level: "Mức 3: Khó",
        levelClass: "badge-level-hard",
        title: "Sắp xếp danh sách Sinh viên đa tiêu chí",
        desc: "Dùng Comparator: sắp xếp điểm giảm dần; nếu bằng điểm thì xếp theo họ tên A-Z.",
        solution: `import java.util.*;\nclass SV { String name; double score; public SV(String n, double s) { this.name = n; this.score = s; } }\n// list.sort(Comparator.comparingDouble((SV s) -> s.score).reversed().thenComparing(s -> s.name));`
      },
      {
        level: "Mức 4: Nâng cao",
        levelClass: "badge-level-expert",
        title: "Hàng đợi ưu tiên (PriorityQueue) cho lập lịch",
        desc: "Cài đặt hàng đợi tự động ưu tiên tiến trình có mức độ ưu tiên cao nhất trước.",
        solution: `import java.util.PriorityQueue;\nclass Job implements Comparable<Job> {\n    String name; int p;\n    public Job(String n, int p) { this.name = n; this.p = p; }\n    @Override public int compareTo(Job o) { return Integer.compare(o.p, this.p); }\n}`
      }
    ]
  },
  {
    chapterId: 6,
    chapterTitle: "Chương 6: Xử lý Ngoại lệ (Exception) & Đọc Ghi File",
    summary: "Xử lý lỗi với try-catch-finally, Checked vs Unchecked Exception, ném lỗi với throw/throws, Custom Exception và thao tác file I/O.",
    exercises: [
      {
        level: "Mức 1: Dễ",
        levelClass: "badge-level-easy",
        title: "Bắt lỗi chia cho số 0 (ArithmeticException)",
        desc: "Nhập 2 số a và b. Nếu b = 0 xuất 'Khong the chia cho 0'.",
        solution: `import java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt(), b = sc.nextInt();\n        try { System.out.println(a / b); } catch (ArithmeticException e) { System.out.println("Khong the chia cho 0"); }\n    }\n}`
      },
      {
        level: "Mức 2: Trung bình",
        levelClass: "badge-level-medium",
        title: "Đọc file an toàn với try-with-resources",
        desc: "Đọc toàn bộ nội dung từ file data.txt và tự động đóng bộ đọc an toàn.",
        solution: `import java.io.*;\npublic class Main {\n    public static void main(String[] args) {\n        try (BufferedReader br = new BufferedReader(new FileReader("data.txt"))) {\n            String l; while ((l = br.readLine()) != null) System.out.println(l);\n        } catch (IOException e) { System.out.println("Loi doc file"); }\n    }\n}`
      },
      {
        level: "Mức 3: Khó",
        levelClass: "badge-level-hard",
        title: "Tạo ngoại lệ tùy chỉnh InvalidAgeException",
        desc: "Kiểm tra tuổi nhập vào, nếu nhỏ hơn 18 hoặc lớn hơn 100 thì throw exception tự tạo.",
        solution: `class InvalidAgeException extends Exception { public InvalidAgeException(String m) { super(m); } }\npublic class Main {\n    static void check(int a) throws InvalidAgeException {\n        if (a < 18 || a > 100) throw new InvalidAgeException("Tuoi ngoai quy dinh");\n    }\n}`
      },
      {
        level: "Mức 4: Nâng cao",
        levelClass: "badge-level-expert",
        title: "Ghi log ngoại lệ tự động ra file hệ thống",
        desc: "Tự động bắt lỗi và ghi vết call-stack kèm thời gian vào file system.log.",
        solution: `import java.io.*;\npublic class Main {\n    public static void log(Throwable t) {\n        try (PrintWriter pw = new PrintWriter(new FileWriter("system.log", true))) {\n            t.printStackTrace(pw);\n        } catch (IOException e) {}\n    }\n}`
      }
    ]
  }
];
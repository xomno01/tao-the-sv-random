
import { University, Country, Labels, Background } from './types';

export const COUNTRIES: Country[] = [
    { code: "VN", name: "Việt Nam" },
    { code: "IN", name: "India" },
    { code: "KR", name: "South Korea" },
    { code: "JP", name: "Japan" },
    { code: "GB", name: "United Kingdom" },
    { code: "US", name: "United States" },
    { code: "BR", name: "Brazil" },
    { code: "SA", name: "Saudi Arabia" },
    { code: "ID", name: "Indonesia" },
    { code: "EG", name: "Egypt" },
];

export const ALL_UNIVERSITIES: University[] = [
    // Vietnam (VN)
    { country: "VN", name: "ĐH BÁCH KHOA HÀ NỘI", shortName: "HUST", website: "https://www.hust.edu.vn/", domain: "hust.edu.vn" },
    { country: "VN", name: "ĐH QUỐC GIA HÀ NỘI", shortName: "VNU", website: "https://vnu.edu.vn/", domain: "vnu.edu.vn" },
    { country: "VN", name: "ĐH NGOẠI THƯƠNG", shortName: "FTU", website: "https://www.ftu.edu.vn/", domain: "ftu.edu.vn" },
    // India (IN)
    { country: "IN", name: "IIT BOMBAY", shortName: "IITB", website: "https://www.iitb.ac.in/", domain: "iitb.ac.in" },
    { country: "IN", name: "UNIVERSITY OF DELHI", shortName: "DU", website: "https://www.du.ac.in/", domain: "du.ac.in" },
    // South Korea (KR)
    { country: "KR", name: "SEOUL NATIONAL UNIV.", shortName: "SNU", website: "https://www.snu.ac.kr/", domain: "snu.ac.kr" },
    { country: "KR", name: "KAIST", shortName: "KAIST", website: "https://www.kaist.ac.kr/", domain: "kaist.ac.kr" },
    // Japan (JP)
    { country: "JP", name: "THE UNIVERSITY OF TOKYO", shortName: "UTokyo", website: "https://www.u-tokyo.ac.jp/", domain: "u-tokyo.ac.jp" },
    { country: "JP", name: "KYOTO UNIVERSITY", shortName: "KyotoU", website: "https://www.kyoto-u.ac.jp/", domain: "kyoto-u.ac.jp" },
    // UK (GB)
    { country: "GB", name: "UNIVERSITY OF OXFORD", shortName: "Oxford", website: "https://www.ox.ac.uk/", domain: "ox.ac.uk" },
    { country: "GB", name: "UNIVERSITY OF CAMBRIDGE", shortName: "Cambridge", website: "https://www.cam.ac.uk/", domain: "cam.ac.uk" },
    // US
    { country: "US", name: "HARVARD UNIVERSITY", shortName: "Harvard", website: "https://www.harvard.edu/", domain: "harvard.edu" },
    { country: "US", name: "STANFORD UNIVERSITY", shortName: "Stanford", website: "https://www.stanford.edu/", domain: "stanford.edu" },
    // Brazil (BR)
    { country: "BR", name: "UNIV. DE SÃO PAULO", shortName: "USP", website: "https://www5.usp.br/", domain: "usp.br" },
    { country: "BR", name: "UNICAMP", shortName: "Unicamp", website: "https://www.unicamp.br/", domain: "unicamp.br" },
    // Saudi Arabia (SA)
    { country: "SA", name: "KING SAUD UNIVERSITY", shortName: "KSU", website: "https://ksu.edu.sa/", domain: "ksu.edu.sa" },
    { country: "SA", name: "KING ABDULAZIZ UNIV.", shortName: "KAU", website: "https://www.kau.edu.sa/", domain: "kau.edu.sa" },
    // Indonesia (ID)
    { country: "ID", name: "UNIVERSITY OF INDONESIA", shortName: "UI", website: "https://www.ui.ac.id/", domain: "ui.ac.id" },
    { country: "ID", name: "GADJAH MADA UNIVERSITY", shortName: "UGM", website: "https://www.ugm.ac.id/", domain: "ugm.ac.id" },
    // Egypt (EG)
    { country: "EG", name: "CAIRO UNIVERSITY", shortName: "CU", website: "https://cu.edu.eg/en/", domain: "cu.edu.eg" },
    { country: "EG", name: "AIN SHAMS UNIVERSITY", shortName: "ASU", website: "https://www.asu.edu.eg/en/", domain: "asu.edu.eg" },
];

export const FIRST_NAMES: { [key: string]: string[] } = {
    VN: ["An", "Anh", "Bảo", "Bình", "Châu", "Chi", "Công", "Dũng", "Dương", "Giang", "Hà", "Hải", "Hiếu", "Hoà", "Hoàng", "Hùng", "Huy", "Khánh", "Khoa", "Kiên", "Lan", "Linh", "Long", "Minh", "Nam", "Nga", "Ngọc", "Nguyên", "Phong", "Phúc", "Phương", "Quân", "Quang", "Sơn", "Tài", "Tâm", "Thắng", "Thành", "Trang", "Trung", "Tuấn", "Tú", "Việt", "Vinh"],
    US: ["James", "Mary", "John", "Patricia", "Robert", "Jennifer", "Michael", "Linda", "William", "Elizabeth", "David", "Barbara", "Richard", "Susan", "Joseph", "Jessica", "Thomas", "Sarah", "Charles", "Karen"],
    GB: ["Oliver", "Amelia", "George", "Isla", "Harry", "Ava", "Noah", "Olivia", "Jack", "Lily", "Muhammad", "Sophia", "Leo", "Emily", "Oscar", "Grace", "Arthur", "Mia", "Freddie", "Poppy"],
    IN: ["Aarav", "Saanvi", "Aditya", "Diya", "Vihaan", "Ananya", "Arjun", "Priya", "Sai", "Riya", "Reyansh", "Ishita", "Krishna", "Anika", "Ishaan", "Gauri", "Shaurya", "Siya", "Kabir", "Aadhya"],
    JP: ["Haruto", "Yui", "Sota", "Hina", "Yuki", "Sakura", "Kaito", "Mio", "Riku", "Rin", "Hinata", "Mei", "Itsuki", "Aoi", "Takumi", "Yuna", "Yamato", "Koharu", "Ren", "Ichika"],
    KR: ["Min-jun", "Seo-yeon", "Do-yun", "Ji-woo", "Seo-jun", "Ha-eun", "Ye-jun", "Ha-yoon", "Ju-won", "Soo-ah", "Si-woo", "Ji-an", "Ji-ho", "Seo-ah", "Jun-seo", "Da-eun", "Gun-woo", "Chae-won"],
    BR: ["Miguel", "Alice", "Arthur", "Sophia", "Heitor", "Helena", "Bernardo", "Valentina", "Davi", "Laura", "Théo", "Isabella", "Gabriel", "Manuela", "Enzo", "Júlia", "Pedro", "Lorena", "Lucas", "Lívia"],
    SA: ["Mohammed", "Fatima", "Abdullah", "Noura", "Fahad", "Sara", "Ali", "Hessa", "Saud", "Lama", "Khalid", "Reem", "Abdulaziz", "Joud", "Faisal", "Ghada"],
    ID: ["Budi", "Siti", "Putra", "Dewi", "Adi", "Ayu", "Eko", "Fitri", "Joko", "Indah", "Rizki", "Lestari", "Agus", "Wulan", "Hendra", "Ratna"],
    EG: ["Mohamed", "Fatma", "Ahmed", "Mariam", "Mahmoud", "Habiba", "Youssef", "Aya", "Ali", "Salma", "Mostafa", "Nour", "Omar", "Jana", "Khaled", "Hana"],
};

export const LAST_NAMES: { [key: string]: string[] } = {
    VN: ["Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Huỳnh", "Phan", "Vũ", "Võ", "Đặng", "Bùi", "Đỗ", "Hồ", "Ngô", "Dương", "Lý"],
    US: ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin"],
    GB: ["Smith", "Jones", "Taylor", "Brown", "Williams", "Wilson", "Johnson", "Davies", "Robinson", "Wright", "Thompson", "Evans", "Walker", "White", "Roberts", "Green", "Hall", "Wood", "Jackson", "Clarke"],
    IN: ["Patel", "Sharma", "Singh", "Kumar", "Gupta", "Khan", "Shah", "Yadav", "Jain", "Mehta", "Reddy", "Verma", "Das", "Rao", "Mishra", "Chauhan", "Malik", "Kapoor", "Agarwal", "Chopra"],
    JP: ["Sato", "Suzuki", "Takahashi", "Tanaka", "Watanabe", "Ito", "Yamamoto", "Nakamura", "Kobayashi", "Kato", "Yoshida", "Yamada", "Sasaki", "Yamaguchi", "Matsumoto", "Inoue", "Kimura", "Hayashi", "Shimizu", "Mori"],
    KR: ["Kim", "Lee", "Park", "Choi", "Jeong", "Kang", "Cho", "Yoon", "Jang", "Lim", "Han", "Oh", "Seo", "Shin", "Kwon", "Hwang", "Ahn", "Song", "Ryu", "Hong"],
    BR: ["Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Alves", "Pereira", "Lima", "Gomes", "Costa", "Ribeiro", "Martins", "Carvalho", "Almeida", "Lopes", "Soares", "Fernandes", "Vieira", "Barbosa"],
    SA: ["Al-Saud", "Al-Sheikh", "Al-Harbi", "Al-Ghamdi", "Al-Qahtani", "Al-Mutairi", "Al-Dossari", "Al-Zahrani", "Al-Shamrani", "Al-Otaibi"],
    ID: ["Wijaya", "Santoso", "Susanto", "Kusuma", "Tan", "Gunawan", "Setiawan", "Liem", "Putra", "Halim"],
    EG: ["El-Sayed", "Mahmoud", "Mohamed", "Hassan", "Ali", "Ibrahim", "Ahmed", "Mansour", "Kamal", "Fahmy"],
};

export const COURSES: string[] = ["Computer Science", "Mechanical Eng.", "Economics", "Fine Arts", "Physics", "Chemistry", "Political Science", "Business Admin.", "English Lit.", "Architecture"];
export const SCHEDULES: string[] = ["Mon, Wed (7-9am)", "Tue, Thu (1-3pm)", "Fri (9am-12pm)", "Mon, Thu (9-11am)", "Wed, Fri (3-5pm)"];
export const ROOMS: string[] = ["D5-301", "A2-101", "C1-404", "H1-203", "G2-505", "B3-210"];

export const LABELS: { [key: string]: Labels } = {
    VN: { title: "Thẻ nhận dạng sinh viên", id: "Mã số sinh viên", name: "Họ và Tên", dob: "Ngày sinh", course: "Ngành học", expires: "Hết hạn", schedule: "Lịch học", room: "Phòng học", email: "Email" },
    EN: { title: "Student Identification Card", id: "Student ID", name: "Full Name", dob: "Date of Birth", course: "Course", expires: "Expires", schedule: "Schedule", room: "Classroom", email: "Email" }
};

export const CARD_COLORS: string[] = [
    'linear-gradient(145deg, #1e3a8a, #3b82f6)', // Blue
    'linear-gradient(145deg, #047857, #10b981)', // Emerald
    'linear-gradient(145deg, #7e22ce, #a855f7)', // Purple
    'linear-gradient(145deg, #be123c, #f43f5e)', // Rose
    'linear-gradient(145deg, #b45309, #f59e0b)', // Amber
    'linear-gradient(145deg, #1f2937, #4b5563)'  // Slate
];

export const BACKGROUNDS: Background[] = [
    {
        id: 'default',
        name: 'Default',
        style: { backgroundColor: '#111827' }
    },
    {
        id: 'wood',
        name: 'Dark Wood',
        style: {
            backgroundColor: '#3a2a1d',
            backgroundImage: `
                linear-gradient(45deg, rgba(0,0,0,0.2) 25%, transparent 25%, transparent 75%, rgba(0,0,0,0.2) 75%),
                linear-gradient(-45deg, rgba(0,0,0,0.2) 25%, transparent 25%, transparent 75%, rgba(0,0,0,0.2) 75%)`,
            backgroundSize: '30px 30px'
        }
    },
    {
        id: 'marble',
        name: 'White Marble',
        style: {
            backgroundColor: '#f9f9f9',
            backgroundImage: 'linear-gradient(rgba(200, 200, 200, 0.2) .1em, transparent .1em), linear-gradient(90deg, rgba(200, 200, 200, 0.2) .1em, transparent .1em)',
            backgroundSize: '3em 3em'
        }
    },
    {
        id: 'carbon',
        name: 'Carbon Fiber',
        style: {
            backgroundColor: '#222',
            backgroundImage: `
                linear-gradient(45deg, #333 25%, transparent 25%, transparent 75%, #333 75%),
                linear-gradient(45deg, #333 25%, transparent 25%, transparent 75%, #333 75%)`,
            backgroundPosition: '0 0, 10px 10px',
            backgroundSize: '20px 20px',
        }
    },
     {
        id: 'desk',
        name: 'Office Desk',
        style: {
            backgroundColor: '#a9a9a9',
            backgroundImage: 'radial-gradient(#cfcfcf 1px, transparent 1px)',
            backgroundSize: '10px 10px',
        }
    }
];

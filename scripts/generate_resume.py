#!/usr/bin/env python3
"""
Generates an ATS-compliant, single-column, single-page A4 PDF resume
using standard PDF 1.4 specification with Helvetica and Helvetica-Bold fonts.
Produces 100% searchable, selectable text without external libraries.
"""

def escape_pdf(text: str) -> str:
    return text.replace('\\', '\\\\').replace('(', '\\(').replace(')', '\\)')

def build_pdf():
    # A4 Dimensions in points: 595.28 x 841.89
    PAGE_WIDTH = 595.28
    PAGE_HEIGHT = 841.89
    LEFT = 45.0
    RIGHT = 550.0
    
    stream_lines = []
    
    # Starting vertical position near top margin
    current_y = 802.0
    
    def text(font, size, x, y, s):
        stream_lines.append(f"BT /{font} {size} Tf {x:.2f} {y:.2f} Td ({escape_pdf(s)}) Tj ET")
        
    def line(x1, y1, x2, y2, width=0.5):
        stream_lines.append(f"{width:.2f} w {x1:.2f} {y1:.2f} m {x2:.2f} {y2:.2f} l S")
        
    def section_header(title):
        nonlocal current_y
        current_y -= 16.0
        text("F2", 11.0, LEFT, current_y, title.upper())
        current_y -= 4.0
        line(LEFT, current_y, RIGHT, current_y, 0.75)
        current_y -= 12.0

    # 1. NAME AND CONTACT INFORMATION
    text("F2", 20.0, LEFT, current_y, "PONMANIVASAHAN T")
    current_y -= 18.0
    text("F2", 10.5, LEFT, current_y, "Full Stack Developer  |  Software Engineer")
    current_y -= 14.0
    contact_line = "Location: Tamil Nadu, India  |  Email: vasupks01@gmail.com  |  GitHub: github.com/ponmanivasahan  |  LinkedIn: linkedin.com/in/ponmanivasahan"
    text("F1", 9.0, LEFT, current_y, contact_line)
    current_y -= 5.0
    line(LEFT, current_y, RIGHT, current_y, 0.8)
    
    # 2. PROFESSIONAL SUMMARY
    section_header("Professional Summary")
    summary_lines = [
        "Results-oriented Full Stack Developer and B.Tech student at Bannari Amman Institute of Technology (CGPA: 8.0/10.0) with",
        "demonstrated production experience architecting, building, and deploying scalable full-stack web applications and REST APIs.",
        "Proven track record creating Mosh Automation (moshautomation.com), an IoT automation platform featuring a dynamic quotation",
        "calculator, customer self-service portal, Razorpay payment gateway integration, and automated PDF invoice generation.",
        "Proficient in React.js, TypeScript, Node.js, Express.js, MySQL relational database design, Flutter mobile development, and core DSA."
    ]
    for sl in summary_lines:
        text("F1", 9.0, LEFT, current_y, sl)
        current_y -= 12.0
        
    # 3. TECHNICAL SKILLS
    section_header("Technical Skills")
    skills = [
        ("Programming Languages:", "JavaScript (ES6+), TypeScript, C++, Python, Dart, SQL"),
        ("Frontend Development:", "React.js, Tailwind CSS, HTML5, CSS3, Responsive Web Design, Component Architecture"),
        ("Backend & APIs:", "Node.js, Express.js, RESTful API Development, Secure Webhooks, JWT Authentication"),
        ("Databases & Storage:", "MySQL, Relational Schema Design, Query Optimization, Transaction Management"),
        ("Mobile & Cloud Deployment:", "Flutter, Android Development, Vercel Edge Deployment, Git, GitHub"),
        ("Core Competencies:", "Data Structures & Algorithms (DSA), Razorpay Payment Gateway, Automated PDF Generation")
    ]
    for cat, val in skills:
        text("F2", 9.0, LEFT, current_y, cat)
        text("F1", 9.0, LEFT + 128.0, current_y, val)
        current_y -= 12.5
        
    # 4. PROFESSIONAL / PRODUCTION PROJECTS
    section_header("Professional & Production Projects")
    
    # Project 1: Mosh Automation
    text("F2", 10.0, LEFT, current_y, "Mosh Automation - Commercial IoT Water Monitoring & Motor Automation Platform")
    text("F2", 9.0, 410.0, current_y, "Production (Live: moshautomation.com)")
    current_y -= 12.0
    text("F1", 8.8, LEFT, current_y, "Tech Stack: React.js, Node.js, Express.js, MySQL, REST APIs, Razorpay API, Automated PDF Generation, Vercel")
    current_y -= 12.5
    mosh_bullets = [
        "Architected and deployed a commercial full-stack web platform serving residential and agricultural water management operations.",
        "Engineered customer self-service portal with dynamic quotation calculator enabling instant component selection and pricing calculation.",
        "Integrated Razorpay payment gateway with server-side webhook signature verification for secure automated transaction processing.",
        "Built automated server-side PDF invoice generation dispatched upon successful transactions, replacing manual billing workflows.",
        "Developed administrative dashboard providing real-time inventory management, customer record tracking, and dispatch monitoring."
    ]
    for b in mosh_bullets:
        text("F1", 9.0, LEFT + 8.0, current_y, "- " + b)
        current_y -= 12.0
        
    current_y -= 4.0
    # Project 2: Tripzo
    text("F2", 10.0, LEFT, current_y, "Tripzo - Fleet Transit & Passenger Scheduling Application")
    text("F2", 9.0, 485.0, current_y, "In Progress")
    current_y -= 12.0
    text("F1", 8.8, LEFT, current_y, "Tech Stack: Flutter, Dart, Node.js, Express.js, MySQL, REST APIs, QR Code Scanner")
    current_y -= 12.5
    tripzo_bullets = [
        "Developing cross-platform mobile application to streamline passenger ticketing, route navigation, and bus fleet transit workflows.",
        "Implemented OTP attendance verification and digital QR code ticketing validation for rapid boarding and conductor workflows.",
        "Designed normalized MySQL relational schemas and RESTful backend services for real-time seat tracking and schedule dispatches."
    ]
    for b in tripzo_bullets:
        text("F1", 9.0, LEFT + 8.0, current_y, "- " + b)
        current_y -= 12.0
        
    current_y -= 4.0
    # Project 3: AI Telecaller
    text("F2", 10.0, LEFT, current_y, "AI Telecaller - Automated Conversational Telephony & Speech Agent")
    text("F2", 9.0, 435.0, current_y, "Concept / Prototype")
    current_y -= 12.0
    text("F1", 8.8, LEFT, current_y, "Tech Stack: React.js, Node.js, Python, Speech Synthesis API, WebSockets, REST APIs")
    current_y -= 12.5
    tele_bullets = [
        "Researched and built prototype dashboard interface exploring automated voice calling campaigns and speech interaction telemetry.",
        "Implemented event-driven WebSocket communication and real-time audio interaction queues for outbound campaign monitoring."
    ]
    for b in tele_bullets:
        text("F1", 9.0, LEFT + 8.0, current_y, "- " + b)
        current_y -= 12.0
        
    # 5. ACADEMIC PROJECTS
    section_header("Academic Projects & Problem Solving")
    acad_bullets = [
        "Data Structures & Algorithms Repository: Implemented Stack, Queue, Linked Lists, BST, and Graph BFS/DFS traversal engines in Python/C++.",
        "Directory Indexing & Student Grade System: Built search and indexing console application with hash tables and algorithmic record ranking.",
        "Solved 50+ timed programming challenges focusing on optimal asymptotic time and space complexity (O(1) lookups, O(n log n) sorting)."
    ]
    for b in acad_bullets:
        text("F1", 9.0, LEFT + 8.0, current_y, "- " + b)
        current_y -= 12.0
        
    # 6. EDUCATION
    section_header("Education")
    text("F2", 10.0, LEFT, current_y, "Bannari Amman Institute of Technology (BIT)")
    text("F1", 9.0, 455.0, current_y, "Tamil Nadu, India")
    current_y -= 12.0
    text("F1", 9.0, LEFT, current_y, "Bachelor of Technology (B.Tech)  |  CGPA: 8.0 / 10.0  |  Expected Graduation: 2026")
    current_y -= 12.0
    text("F1", 8.5, LEFT, current_y, "Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Management Systems (DBMS), Web Tech")
    current_y -= 12.0
    
    # 7. ACHIEVEMENTS AND CERTIFICATIONS
    section_header("Achievements & Certifications")
    achieve_bullets = [
        "CCBP 4.0 DSA Challenge: Ranked 70th among thousands of participants solving competitive algorithmic problems.",
        "Commercial SaaS Launch: Successfully architected, launched, and maintaining commercial platform moshautomation.com with active users.",
        "HTML Growth Cycle Certification: Validated web standards, structural accessibility (a11y), and semantic DOM architecture."
    ]
    for b in achieve_bullets:
        text("F1", 9.0, LEFT + 8.0, current_y, "- " + b)
        current_y -= 12.0

    print(f"Final current_y = {current_y:.2f} (Target margin: >= 40.0)")
    
    stream_content = "\n".join(stream_lines)
    stream_bytes = stream_content.encode('latin1')
    stream_len = len(stream_bytes)
    
    # Assemble PDF-1.4 objects
    objs = []
    
    # 1: Catalog
    objs.append("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n")
    
    # 2: Pages
    objs.append("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n")
    
    # 3: Page (A4: 595.28 x 841.89)
    objs.append(f"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {PAGE_WIDTH:.2f} {PAGE_HEIGHT:.2f}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n")
    
    # 4: Stream
    objs.append(f"4 0 obj\n<< /Length {stream_len} >>\nstream\n{stream_content}\nendstream\nendobj\n")
    
    # 5: Font F1 (Helvetica)
    objs.append("5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n")
    
    # 6: Font F2 (Helvetica-Bold)
    objs.append("6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n")
    
    # Compute xref offsets
    header = "%PDF-1.4\n"
    offsets = []
    current_offset = len(header.encode('latin1'))
    
    for obj in objs:
        offsets.append(current_offset)
        current_offset += len(obj.encode('latin1'))
        
    xref_offset = current_offset
    xref = "xref\n0 7\n0000000000 65535 f \n"
    for off in offsets:
        xref += f"{off:010d} 00000 n \n"
        
    trailer = f"trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n{xref_offset}\n%%EOF\n"
    
    full_pdf = header + "".join(objs) + xref + trailer
    return full_pdf.encode('latin1')

if __name__ == '__main__':
    pdf_bytes = build_pdf()
    with open('public/resume.pdf', 'wb') as f:
        f.write(pdf_bytes)
    with open('public/Ponmanivasahan_T_Full_Stack_Developer_Resume.pdf', 'wb') as f:
        f.write(pdf_bytes)
    print("Successfully generated public/resume.pdf and public/Ponmanivasahan_T_Full_Stack_Developer_Resume.pdf")

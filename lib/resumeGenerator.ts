import jsPDF from "jspdf";
import { mockUser, getCompletedCourses, getCompletedSkills } from "./mockData";

/**
 * Resume Generator Library
 * Automatically generates a professional PDF resume based on user's completed courses
 */

export interface ResumeData {
    personalInfo: {
        name: string;
        email: string;
        phone: string;
        location: string;
        website?: string;
    };
    summary: string;
    skills: string[];
    completedCourses: {
        title: string;
        completedDate: string;
        duration: string;
    }[];
    projects: {
        title: string;
        description: string;
        technologies: string[];
    }[];
}

/**
 * Get auto-generated resume data from user progress
 */
export function generateResumeData(): ResumeData {
    const completedCourses = getCompletedCourses();
    const skills = getCompletedSkills();

    return {
        personalInfo: {
            name: mockUser.name,
            email: mockUser.email,
            phone: "+998 90 123 45 67",
            location: "Toshkent, O'zbekiston",
            website: "github.com/abbosdev",
        },
        summary:
            "Najot Ta'lim platformasida o'qiyotgan motivatsiyali dasturchi. Zamonaviy web texnologiyalarini o'rganish va amaliyotda qo'llashga qiziqaman. Kurs jarayonida bir nechta real loyihalar ustida ishladim.",
        skills: skills.length > 0 ? skills : ["HTML", "CSS", "JavaScript"], // Fallback
        completedCourses: completedCourses.map((course) => ({
            title: course.title,
            completedDate: new Date().toLocaleDateString("uz-UZ", {
                year: "numeric",
                month: "long",
            }),
            duration: course.duration,
        })),
        projects: [
            {
                title: "E-commerce Dashboard",
                description:
                    "React.js va TypeScript yordamida yaratilgan admin panel. Real-time ma'lumotlar va interaktiv grafiklar.",
                technologies: ["React.js", "TypeScript", "Tailwind CSS", "Recharts"],
            },
            {
                title: "Todo Application",
                description:
                    "To'liq funktsional vazifalar boshqaruv dasturi. CRUD operatsiyalar va localStorage integratsiyasi.",
                technologies: ["React.js", "Hooks", "Local Storage"],
            },
        ],
    };
}

/**
 * Generate and download PDF resume
 */
export function downloadResumePDF(resumeData: ResumeData) {
    const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
    });

    // Page dimensions
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    let yPos = margin;

    // ============================================
    // HEADER SECTION (Green Background)
    // ============================================
    doc.setFillColor(34, 197, 94); // Najot Green
    doc.rect(0, 0, pageWidth, 60, "F");

    // Name
    doc.setTextColor(255, 255, 255); // White
    doc.setFontSize(28);
    doc.setFont("helvetica", "bold");
    doc.text(resumeData.personalInfo.name, margin, 25);

    // Title/Level
    doc.setFontSize(14);
    doc.setFont("helvetica", "normal");
    doc.text(`${mockUser.level} Developer`, margin, 35);

    // Contact Info
    doc.setFontSize(10);
    yPos = 45;
    doc.text(`📧 ${resumeData.personalInfo.email}`, margin, yPos);
    doc.text(`📱 ${resumeData.personalInfo.phone}`, margin + 70, yPos);
    yPos += 5;
    doc.text(`📍 ${resumeData.personalInfo.location}`, margin, yPos);
    if (resumeData.personalInfo.website) {
        doc.text(`🌐 ${resumeData.personalInfo.website}`, margin + 70, yPos);
    }

    // ============================================
    // SUMMARY SECTION
    // ============================================
    yPos = 75;
    doc.setTextColor(34, 197, 94); // Green
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("XULOSA", margin, yPos);

    doc.setTextColor(51, 51, 51); // Dark gray
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    yPos += 7;

    // Wrap text
    const summaryLines = doc.splitTextToSize(
        resumeData.summary,
        pageWidth - 2 * margin
    );
    doc.text(summaryLines, margin, yPos);
    yPos += summaryLines.length * 5 + 5;

    // ============================================
    // SKILLS SECTION
    // ============================================
    yPos += 5;
    doc.setTextColor(34, 197, 94);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("KO'NIKMALAR", margin, yPos);
    yPos += 7;

    doc.setTextColor(51, 51, 51);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");

    // Skills as badges
    let xPos = margin;
    resumeData.skills.forEach((skill, index) => {
        const skillWidth = doc.getTextWidth(skill) + 6;

        // Check if skill fits on current line
        if (xPos + skillWidth > pageWidth - margin) {
            xPos = margin;
            yPos += 8;
        }

        // Draw skill badge
        doc.setFillColor(34, 197, 94, 20); // Light green background
        doc.roundedRect(xPos, yPos - 4, skillWidth, 6, 2, 2, "F");
        doc.setTextColor(34, 197, 94);
        doc.text(skill, xPos + 3, yPos);

        xPos += skillWidth + 4;
    });

    yPos += 10;

    // ============================================
    // COMPLETED COURSES SECTION
    // ============================================
    if (resumeData.completedCourses.length > 0) {
        yPos += 5;
        doc.setTextColor(34, 197, 94);
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text("TUGATILGAN KURSLAR", margin, yPos);
        yPos += 7;

        resumeData.completedCourses.forEach((course) => {
            // Check if we need a new page
            if (yPos > pageHeight - 40) {
                doc.addPage();
                yPos = margin;
            }

            doc.setTextColor(51, 51, 51);
            doc.setFontSize(11);
            doc.setFont("helvetica", "bold");
            doc.text(course.title, margin, yPos);

            doc.setFontSize(9);
            doc.setFont("helvetica", "normal");
            doc.setTextColor(100, 100, 100);
            yPos += 5;
            doc.text(
                `Najot Ta'lim • ${course.completedDate} • ${course.duration}`,
                margin,
                yPos
            );

            doc.setFillColor(34, 197, 94);
            doc.circle(margin - 3, yPos - 2.5, 1, "F"); // Bullet point

            yPos += 7;
        });
    }

    // ============================================
    // PROJECTS SECTION
    // ============================================
    if (resumeData.projects.length > 0) {
        yPos += 5;
        doc.setTextColor(34, 197, 94);
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text("LOYIHALAR", margin, yPos);
        yPos += 7;

        resumeData.projects.forEach((project) => {
            // Check if we need a new page
            if (yPos > pageHeight - 50) {
                doc.addPage();
                yPos = margin;
            }

            doc.setTextColor(51, 51, 51);
            doc.setFontSize(11);
            doc.setFont("helvetica", "bold");
            doc.text(project.title, margin, yPos);
            yPos += 5;

            doc.setFontSize(9);
            doc.setFont("helvetica", "normal");
            doc.setTextColor(80, 80, 80);
            const descLines = doc.splitTextToSize(
                project.description,
                pageWidth - 2 * margin
            );
            doc.text(descLines, margin, yPos);
            yPos += descLines.length * 4 + 3;

            doc.setTextColor(34, 197, 94);
            doc.setFontSize(9);
            doc.text(
                `Texnologiyalar: ${project.technologies.join(", ")}`,
                margin,
                yPos
            );

            yPos += 8;
        });
    }

    // ============================================
    // FOOTER
    // ============================================
    const footerY = pageHeight - 15;
    doc.setFillColor(240, 240, 240);
    doc.rect(0, footerY - 5, pageWidth, 20, "F");

    doc.setTextColor(100, 100, 100);
    doc.setFontSize(8);
    doc.setFont("helvetica", "italic");
    doc.text(
        "Bu resume Najot LMS platformasi tomonidan avtomatik yaratilgan",
        pageWidth / 2,
        footerY,
        { align: "center" }
    );

    // ============================================
    // SAVE PDF
    // ============================================
    const fileName = `${resumeData.personalInfo.name
        .toLowerCase()
        .replace(/\s+/g, "-")}-resume.pdf`;
    doc.save(fileName);
}

/**
 * Get resume preview HTML for display
 */
export function getResumePreviewHTML(resumeData: ResumeData): string {
    return `
    <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; background: white; padding: 40px;">
      <!-- Header -->
      <div style="background: #22C55E; color: white; padding: 30px; margin: -40px -40px 30px -40px;">
        <h1 style="margin: 0; font-size: 32px; font-weight: bold;">${resumeData.personalInfo.name}</h1>
        <p style="margin: 5px 0 15px 0; font-size: 16px;">${mockUser.level} Developer</p>
        <div style="font-size: 12px; opacity: 0.9;">
          <p style="margin: 2px 0;">📧 ${resumeData.personalInfo.email} | 📱 ${resumeData.personalInfo.phone}</p>
          <p style="margin: 2px 0;">📍 ${resumeData.personalInfo.location} ${resumeData.personalInfo.website ? "| 🌐 " + resumeData.personalInfo.website : ""}</p>
        </div>
      </div>

      <!-- Summary -->
      <div style="margin-bottom: 25px;">
        <h2 style="color: #22C55E; font-size: 18px; margin-bottom: 10px; border-bottom: 2px solid #22C55E; padding-bottom: 5px;">XULOSA</h2>
        <p style="color: #333; line-height: 1.6; margin: 0;">${resumeData.summary}</p>
      </div>

      <!-- Skills -->
      <div style="margin-bottom: 25px;">
        <h2 style="color: #22C55E; font-size: 18px; margin-bottom: 10px; border-bottom: 2px solid #22C55E; padding-bottom: 5px;">KO'NIKMALAR</h2>
        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
          ${resumeData.skills
            .map(
                (skill) =>
                    `<span style="background: rgba(34, 197, 94, 0.1); color: #22C55E; padding: 6px 12px; border-radius: 6px; font-size: 13px; font-weight: 500;">${skill}</span>`
            )
            .join("")}
        </div>
      </div>

      ${resumeData.completedCourses.length > 0
            ? `
      <!-- Courses -->
      <div style="margin-bottom: 25px;">
        <h2 style="color: #22C55E; font-size: 18px; margin-bottom: 10px; border-bottom: 2px solid #22C55E; padding-bottom: 5px;">TUGATILGAN KURSLAR</h2>
        ${resumeData.completedCourses
                .map(
                    (course) => `
          <div style="margin-bottom: 15px;">
            <h3 style="color: #333; font-size: 15px; margin: 0 0 5px 0; font-weight: 600;">${course.title}</h3>
            <p style="color: #666; font-size: 13px; margin: 0;">Najot Ta'lim • ${course.completedDate} • ${course.duration}</p>
          </div>
        `
                )
                .join("")}
      </div>
      `
            : ""
        }

      ${resumeData.projects.length > 0
            ? `
      <!-- Projects -->
      <div style="margin-bottom: 25px;">
        <h2 style="color: #22C55E; font-size: 18px; margin-bottom: 10px; border-bottom: 2px solid #22C55E; padding-bottom: 5px;">LOYIHALAR</h2>
        ${resumeData.projects
                .map(
                    (project) => `
          <div style="margin-bottom: 15px;">
            <h3 style="color: #333; font-size: 15px; margin: 0 0 5px 0; font-weight: 600;">${project.title}</h3>
            <p style="color: #555; font-size: 13px; margin: 0 0 5px 0; line-height: 1.5;">${project.description}</p>
            <p style="color: #22C55E; font-size: 12px; margin: 0;"><strong>Texnologiyalar:</strong> ${project.technologies.join(", ")}</p>
          </div>
        `
                )
                .join("")}
      </div>
      `
            : ""
        }

      <!-- Footer -->
      <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #E5E5E5; text-align: center;">
        <p style="color: #999; font-size: 11px; font-style: italic; margin: 0;">Bu resume Najot LMS platformasi tomonidan avtomatik yaratilgan</p>
      </div>
    </div>
  `;
}

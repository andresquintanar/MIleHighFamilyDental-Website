export interface NavItem {
    label: string;
    href: string;
    children?: NavItem[];
}

export const navigation: NavItem[] = [
    { label: "Home", href: "/" },
    {
        label: "About Us",
        href: "/about-us",
        children: [
            { label: "Meet Dr. Isaac Quintanar", href: "/about-us/meet-dr-isaac-quintanar" },
            { label: "Staff", href: "/about-us/staff" },
        ],
    },
    { label: "Smile Gallery", href: "/smile-gallery" },
    { label: "Services", href: "/services" },
    { label: "Payment Plans", href: "/payment-plans" },
    { label: "Office", href: "/office" },
    { label: "New Patients", href: "/new-patients" },
    {
        label: "Contact Us",
        href: "/contact-us",
        children: [
            { label: "Appointment Request", href: "/contact-us/appointment-request" },
        ],
    },
    {
        label: "Patient Education",
        href: "/patient-education",
        children: [
            { label: "Educational Videos", href: "/patient-education/educational-videos" },
            { label: "Cosmetic & General Dentistry", href: "/patient-education/cosmetic-and-general" },
            { label: "Emergency Care", href: "/patient-education/emergency-care" },
            { label: "Endodontics", href: "/patient-education/endodontics" },
            { label: "Implant Dentistry", href: "/patient-education/implant-dentistry" },
            { label: "Oral Health", href: "/patient-education/oral-health" },
            { label: "Oral Hygiene", href: "/patient-education/oral-hygiene" },
            { label: "Oral Surgery", href: "/patient-education/oral-surgery" },
            { label: "Orthodontics", href: "/patient-education/orthodontics" },
            { label: "Pediatric Dentistry", href: "/patient-education/pediatric-dentistry" },
            { label: "Periodontal Therapy", href: "/patient-education/periodontal-therapy" },
            { label: "Technology", href: "/patient-education/technology" },
        ],
    },
    { label: "Store", href: "/store" },
];

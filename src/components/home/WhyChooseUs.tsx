import { Star } from 'lucide-react';

const features = [
    "State-of-the-Art Technology",
    "Comfortable & Relaxing Environment",
    "Experienced & Caring Team",
    "Comprehensive Treatment Plans",
    "Emergency Appointments Available",
    "Accepting New Patients"
];

const WhyChooseUs: React.FC = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/2">
                    <img
                        src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
                        alt="Dental Office Interior"
                        className="rounded-xl shadow-2xl w-full object-cover h-[400px]"
                    />
                    {/* Note: In a real project, we would use local assets or optimized images. This is a placeholder from Unsplash. */}
                </div>
                <div className="md:w-1/2">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary mb-6">
                        Why Choose Mile High Family Dental?
                    </h2>
                    <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                        We are dedicated to providing the highest quality dental care in a comfortable and welcoming environment.
                        Our team uses the latest technology to ensure your treatment is precise, efficient, and pain-free.
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {features.map((feature) => (
                            <li key={feature} className="flex items-center gap-2 text-secondary font-medium">
                                <div className="bg-brand/10 p-1 rounded-full text-brand">
                                    <Star className="h-4 w-4 fill-current" />
                                </div>
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;

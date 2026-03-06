import { MapPin, Phone, Clock } from 'lucide-react';
import { Button } from '../ui/Button';

const ContactInfo: React.FC = () => {
    return (
        <section className="py-20 bg-slate-900 text-white">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12">
                    <div>
                        <h2 className="text-3xl font-heading font-bold mb-6">Visit Our Office</h2>
                        <p className="text-slate-400 mb-8 max-w-md">
                            Conveniently located in Denver, we are ready to serve all your dental needs.
                            Schedule your appointment today!
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <MapPin className="h-6 w-6 text-brand mt-1" />
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Address</h4>
                                    <p className="text-slate-300">1250 S Sheridan Blvd<br />Denver, CO 80232</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Phone className="h-6 w-6 text-brand mt-1" />
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Phone</h4>
                                    <p className="text-slate-300">(303) 777-5379</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <Clock className="h-6 w-6 text-brand mt-1" />
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Hours</h4>
                                    <p className="text-slate-300">
                                        Mon - Fri: 9:00 AM - 3:00 PM<br />
                                        Saturday: 8:00 AM - 9:00 AM
                                    </p>
                                </div>
                            </div>
                        </div>

                        <Button className="mt-8 bg-brand hover:bg-brand-light text-white" size="lg">
                            Get Directions
                        </Button>
                    </div>

                    <div className="h-[400px] bg-slate-800 rounded-xl overflow-hidden relative">
                        {/* Map Placeholder */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d196236.63471800004!2d-105.02506000000001!3d39.764338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x876c78c028889ff3%3A0xc4f447781f930e46!2sDenver%2C%20CO!5e0!3m2!1sen!2sus!4v1703088000000!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Office Location"
                            className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactInfo;

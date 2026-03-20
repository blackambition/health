import { MessageCircle, Video, MapPin, Star, Lightbulb } from 'lucide-react';

export default function ConsultView() {
  return (
    <div className="space-y-12">
      <section>
        <h1 className="font-headline font-bold text-3xl text-on-background leading-tight mb-2">
          Expert Care, <br/>Tailored for You.
        </h1>
        <p className="text-on-surface-variant text-md font-medium max-w-[85%]">
          Connect with world-class specialists in feminine health and wellness.
        </p>
      </section>

      <section className="grid grid-cols-2 gap-4">
        <div className="col-span-2 bg-gradient-to-br from-primary to-primary-container p-6 rounded-3xl text-on-primary shadow-sm active:scale-[0.98] transition-transform duration-200">
          <div className="flex justify-between items-start mb-6">
            <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
              <MessageCircle size={24} />
            </div>
            <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">Available Now</span>
          </div>
          <h3 className="font-headline font-bold text-xl mb-1">Chat with a Specialist</h3>
          <p className="text-on-primary/80 text-sm mb-4">Instant messaging with verified health professionals.</p>
          <button className="bg-white text-primary font-bold px-6 py-2.5 rounded-xl text-sm w-full">Start Chat</button>
        </div>

        <div className="bg-surface-container p-5 rounded-3xl flex flex-col justify-between h-48 active:scale-[0.98] transition-transform">
          <div className="bg-primary/10 w-12 h-12 rounded-2xl flex items-center justify-center">
            <Video className="text-primary" size={24} />
          </div>
          <div>
            <h3 className="font-headline font-bold text-on-surface text-md leading-snug">Virtual Appointment</h3>
            <p className="text-on-surface-variant text-xs mt-1">Video consultation</p>
          </div>
        </div>

        <div className="bg-secondary-fixed p-5 rounded-3xl flex flex-col justify-between h-48 active:scale-[0.98] transition-transform">
          <div className="bg-on-secondary-fixed/10 w-12 h-12 rounded-2xl flex items-center justify-center">
            <MapPin className="text-on-secondary-fixed-variant" size={24} />
          </div>
          <div>
            <h3 className="font-headline font-bold text-on-secondary-fixed text-md leading-snug">Local Clinic</h3>
            <p className="text-on-secondary-fixed-variant text-xs mt-1">In-person support</p>
          </div>
        </div>
      </section>

      <section>
        <div className="flex justify-between items-end mb-6">
          <h2 className="font-headline font-bold text-xl text-on-background">Recommended</h2>
          <button className="text-primary font-bold text-sm">See All</button>
        </div>
        <div className="flex flex-col gap-4">
          <div className="bg-surface-container-low p-4 rounded-3xl flex gap-4 items-center group">
            <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
              <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200" alt="Doctor" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-headline font-bold text-on-surface">Dr. Sarah Chen</h4>
                  <p className="text-on-surface-variant text-xs font-medium">Gynecologist • 12 yrs exp.</p>
                </div>
                <div className="flex items-center gap-1 bg-white/60 px-2 py-0.5 rounded-full">
                  <Star className="text-amber-500" size={12} />
                  <span className="text-[10px] font-bold text-on-surface">4.9</span>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <span className="bg-primary/5 text-primary text-[10px] px-2 py-1 rounded-lg font-bold">Fertility</span>
                <span className="bg-primary/5 text-primary text-[10px] px-2 py-1 rounded-lg font-bold">Wellness</span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low p-4 rounded-3xl flex gap-4 items-center group">
            <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
              <img src="https://images.unsplash.com/photo-1594824436998-d40d134fa901?auto=format&fit=crop&q=80&w=200&h=200" alt="Doctor" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-headline font-bold text-on-surface">Dr. Elena Rodriguez</h4>
                  <p className="text-on-surface-variant text-xs font-medium">Endocrinologist • 8 yrs exp.</p>
                </div>
                <div className="flex items-center gap-1 bg-white/60 px-2 py-0.5 rounded-full">
                  <Star className="text-amber-500" size={12} />
                  <span className="text-[10px] font-bold text-on-surface">4.8</span>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <span className="bg-primary/5 text-primary text-[10px] px-2 py-1 rounded-lg font-bold">Hormones</span>
                <span className="bg-primary/5 text-primary text-[10px] px-2 py-1 rounded-lg font-bold">PCOS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="bg-secondary-container relative overflow-hidden p-6 rounded-3xl shadow-sm">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="text-on-secondary-container" size={16} />
              <span className="text-[11px] font-extrabold tracking-widest text-on-secondary-container uppercase">Daily Wisdom</span>
            </div>
            <h3 className="font-headline font-bold text-on-secondary-container text-lg leading-tight mb-4">
              "Understanding your cycle is the first step to holistic health empowerment."
            </h3>
            <p className="text-on-secondary-container/80 text-sm italic">— Serene Care Editorial</p>
          </div>
        </div>
      </section>
    </div>
  );
}

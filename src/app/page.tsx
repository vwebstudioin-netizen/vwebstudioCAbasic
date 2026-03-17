'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  FirmInfo, Service, TeamMember, Testimonial,
  DEFAULT_FIRM, DEFAULT_SERVICES, DEFAULT_TEAM, DEFAULT_TESTIMONIALS,
} from '@/types';
import { getFirmInfo, getAvailableServices, getVisibleTeam, getVisibleTestimonials } from '@/lib/firestore';
import {
  FiPhone, FiMail, FiMapPin, FiArrowRight, FiStar,
  FiCheckCircle, FiCalendar, FiUsers, FiFileText, FiShield,
  FiTrendingUp, FiBriefcase, FiClipboard,
} from 'react-icons/fi';
import { FaWhatsapp, FaCalculator, FaRocket, FaBuilding } from 'react-icons/fa';
import { motion } from 'framer-motion';

const ICON_MAP: Record<string, React.ReactNode> = {
  Calculator: <FaCalculator className="w-6 h-6" />,
  TrendingUp: <FiTrendingUp className="w-6 h-6" />,
  FileText: <FiFileText className="w-6 h-6" />,
  ClipboardCheck: <FiClipboard className="w-6 h-6" />,
  Building: <FaBuilding className="w-6 h-6" />,
  Shield: <FiShield className="w-6 h-6" />,
  Rocket: <FaRocket className="w-6 h-6" />,
  Briefcase: <FiBriefcase className="w-6 h-6" />,
};

const CATEGORY_COLORS: Record<string, string> = {
  Tax: 'bg-blue-100 text-blue-700',
  GST: 'bg-purple-100 text-purple-700',
  Audit: 'bg-amber-100 text-amber-700',
  Registration: 'bg-emerald-100 text-emerald-700',
  Advisory: 'bg-rose-100 text-rose-700',
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function HomePage() {
  const [firm, setFirm] = useState<FirmInfo>(DEFAULT_FIRM);
  const [services, setServices] = useState<Service[]>(DEFAULT_SERVICES);
  const [team, setTeam] = useState<TeamMember[]>(DEFAULT_TEAM);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(DEFAULT_TESTIMONIALS);

  useEffect(() => {
    getFirmInfo().then((d) => d && setFirm(d));
    getAvailableServices().then((d) => d.length > 0 && setServices(d));
    getVisibleTeam().then((d) => d.length > 0 && setTeam(d));
    getVisibleTestimonials().then((d) => d.length > 0 && setTestimonials(d));
  }, []);

  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section id="home" className="relative min-h-[100vh] flex items-center overflow-hidden">
        <Image
          src={firm.heroImage || DEFAULT_FIRM.heroImage}
          alt="CA Office"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/50" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent-light px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <FiCheckCircle className="w-4 h-4" />
              {firm.firmRegNo}
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-4">
              {firm.name}
            </h1>
            <p className="text-lg text-white/60 uppercase tracking-widest mb-3 text-sm">
              Chartered Accountants
            </p>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              {firm.tagline}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href={`tel:${firm.phone}`} className="btn-accent !py-3.5 !px-8 !text-base">
                <FiPhone className="w-5 h-5" />
                Free Consultation
              </a>
              <a
                href={`https://wa.me/${firm.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-8 py-3.5 rounded-lg font-semibold
                           hover:bg-green-600 transition-all duration-300 inline-flex items-center gap-2"
              >
                <FaWhatsapp className="w-5 h-5" />
                WhatsApp Us
              </a>
              <a href="#services" className="btn-outline !border-white/30 !text-white hover:!bg-white/10 hover:!text-white !py-3.5 !px-8">
                Our Services
                <FiArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════ SERVICES ═══════ */}
      <section id="services" className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <span className="badge-green">What We Do</span>
            <h2 className="font-heading text-3xl md:text-4xl text-primary mt-3 mb-4">Our Services</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Comprehensive financial and taxation services tailored for individuals, businesses, and corporations.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg
                           hover:border-accent/30 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-accent-light text-accent-dark flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-colors">
                  {ICON_MAP[service.icon] || <FiFileText className="w-6 h-6" />}
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${CATEGORY_COLORS[service.category] || 'bg-gray-100 text-gray-600'}`}>
                  {service.category}
                </span>
                <h3 className="font-heading text-lg text-primary mt-2 mb-2">{service.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ STATS ═══════ */}
      <section className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { num: `${firm.yearsExperience}+`, label: 'Years Experience', icon: <FiCalendar className="w-6 h-6" /> },
              { num: `${firm.clientsServed.toLocaleString()}+`, label: 'Clients Served', icon: <FiUsers className="w-6 h-6" /> },
              { num: `${firm.returnsFiledYearly.toLocaleString()}+`, label: 'Returns Filed / Year', icon: <FiFileText className="w-6 h-6" /> },
              { num: `${firm.auditsConducted}+`, label: 'Audits Conducted', icon: <FiShield className="w-6 h-6" /> },
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-full bg-accent/20 text-accent mx-auto flex items-center justify-center mb-3">
                  {stat.icon}
                </div>
                <div className="font-heading text-3xl md:text-4xl text-white mb-1">{stat.num}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ ABOUT ═══════ */}
      <section id="about" className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="badge-green">About Us</span>
              <h2 className="font-heading text-3xl md:text-4xl text-primary mt-3 mb-6">
                Trusted Financial Partners for Your Success
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">{firm.description}</p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  'ICAI Registered Firm',
                  'Experienced CA Team',
                  'Timely Filing & Compliance',
                  'Transparent Pricing',
                  'Personalized Service',
                  'Digital-First Approach',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <FiCheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-accent-light rounded-xl">
                <p className="text-accent-dark text-sm font-medium">{firm.firmRegNo}</p>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                  alt="CA Office"
                  width={600}
                  height={400}
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-5">
                <div className="font-heading text-3xl text-primary">{firm.yearsExperience}+</div>
                <div className="text-gray-500 text-sm">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════ TEAM ═══════ */}
      <section id="team" className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <span className="badge-green">Our Experts</span>
            <h2 className="font-heading text-3xl md:text-4xl text-primary mt-3 mb-4">Meet Our Team</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              A team of qualified Chartered Accountants and financial experts committed to your success.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-heading text-xl text-white">{member.name}</h3>
                    <p className="text-accent text-sm font-medium">{member.designation}</p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-gray-500 text-xs mb-3">{member.membershipNo}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {member.qualifications.map((q, j) => (
                      <span key={j} className="badge-blue">{q}</span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {member.specializations.map((s, j) => (
                      <span key={j} className="badge-green">{s}</span>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-2 text-gray-500 text-sm">
                    <FiCalendar className="w-4 h-4" />
                    {member.experience} years experience
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <section id="testimonials" className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <span className="badge-green">Client Feedback</span>
            <h2 className="font-heading text-3xl md:text-4xl text-primary mt-3 mb-4">What Our Clients Say</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Trusted by 2500+ clients across Hyderabad and Telangana.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <FiStar
                      key={j}
                      className={`w-4 h-4 ${j < t.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`}
                    />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">
                  &ldquo;{t.comment}&rdquo;
                </p>
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-semibold text-primary text-sm">{t.clientName}</p>
                  <p className="text-gray-400 text-xs">{t.company}</p>
                  <span className="badge-blue mt-2 inline-block">{t.serviceType}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section className="bg-accent py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-white mb-4">
            Need Expert Financial Guidance?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Whether it&apos;s ITR filing, GST compliance, or starting a new business — our team is here to help.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`tel:${firm.phone}`} className="btn-primary !bg-white !text-primary hover:!bg-gray-100 !py-3.5 !px-8">
              <FiPhone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href={`https://wa.me/${firm.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !bg-green-600 hover:!bg-green-700 !py-3.5 !px-8"
            >
              <FaWhatsapp className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ═══════ CONTACT ═══════ */}
      <section id="contact" className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <span className="badge-green">Get In Touch</span>
            <h2 className="font-heading text-3xl md:text-4xl text-primary mt-3 mb-4">Contact Us</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Visit our office or reach out through any of the channels below.
            </p>
          </motion.div>
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact Cards */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-4">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-light text-accent-dark flex items-center justify-center flex-shrink-0">
                  <FiPhone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <a href={`tel:${firm.phone}`} className="text-primary font-semibold hover:text-accent transition-colors">
                    {firm.phone}
                  </a>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-light text-accent-dark flex items-center justify-center flex-shrink-0">
                  <FiMail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <a href={`mailto:${firm.email}`} className="text-primary font-semibold hover:text-accent transition-colors">
                    {firm.email}
                  </a>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">
                  <FaWhatsapp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">WhatsApp</p>
                  <a
                    href={`https://wa.me/${firm.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-semibold hover:text-green-600 transition-colors"
                  >
                    Chat with us
                  </a>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-light text-accent-dark flex items-center justify-center flex-shrink-0">
                  <FiMapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Office Address</p>
                  <p className="text-primary font-semibold">{firm.address}</p>
                  <div className="mt-2 text-sm text-gray-500">
                    <p>Mon–Fri: {firm.workingHours.weekdays}</p>
                    <p>Saturday: {firm.workingHours.saturday}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100 h-full min-h-[400px]">
                <iframe
                  src={firm.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '400px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

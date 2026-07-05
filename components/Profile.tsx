
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Mail, 
  Instagram, 
  Target, 
  ShieldCheck, 
  Zap, 
  Star, 
  Award, 
  ArrowLeft, 
  Home,
  ExternalLink,
  Info
} from 'lucide-react';

interface Stat {
  label: string;
  value: number;
  color: string;
}

interface ProfileData {
  name: string;
  role: string;
  subRole: string;
  photo: string;
  level: string;
  color: string;
  objective: string;
  email: string;
  instagram?: string;
  brief: string;
  fileNumber: string;
  stats: Stat[];
  achievements: string[];
}

interface ProfileProps {
  onBack: () => void;
  onHome: () => void;
}

const ProfileCard: React.FC<{ profile: ProfileData; index: number }> = ({ profile, index }) => {
  const [imgError, setImgError] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
      className="relative group"
    >
      {/* Background Glow Effect */}
      <div className={`absolute -inset-4 ${profile.color} opacity-10 blur-3xl rounded-[4rem] group-hover:opacity-20 transition-opacity duration-700`}></div>
      
      <div className="relative border-[6px] border-black bg-slate-900/90 backdrop-blur-2xl rounded-[3.5rem] shadow-[20px_20px_0px_#000] overflow-hidden flex flex-col lg:flex-row items-stretch">
        
        {/* Left Section: Character Portrait */}
        <div className={`w-full lg:w-[35%] ${profile.color} relative border-b-6 lg:border-b-0 lg:border-r-6 border-black overflow-hidden`}>
          <div className="absolute inset-0 halftone-bg opacity-30 pointer-events-none z-10"></div>
          
          <div className="relative h-full min-h-[400px] flex items-center justify-center p-8">
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="relative w-full aspect-[3/4] z-20"
            >
              <div className="absolute inset-0 bg-black translate-x-4 translate-y-4 rounded-[2.5rem]"></div>
              <div className="absolute inset-0 bg-white border-4 border-black rounded-[2.5rem] overflow-hidden">
                {!imgError ? (
                  <img 
                    src={profile.photo} 
                    alt={profile.name} 
                    className="w-full h-full object-cover object-top"
                    onError={() => setImgError(true)}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800 text-white p-6 text-center">
                    <User className="w-20 h-20 mb-4 opacity-20" />
                    <p className="font-black uppercase text-[10px] text-yellow-400">Portrait Sync Error</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>
            </motion.div>

            {/* Level Badge */}
            <motion.div 
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: -12 }}
              transition={{ type: "spring", delay: 0.5 }}
              className="absolute top-10 left-10 bg-yellow-400 border-4 border-black px-6 py-2 rounded-2xl z-30 shadow-[6px_6px_0px_#000]"
            >
              <div className="text-[10px] font-black uppercase text-black leading-none mb-1">{profile.role}</div>
              <div className="text-4xl font-black text-black comic-font leading-none">{profile.level}</div>
            </motion.div>
          </div>
        </div>

        {/* Right Section: Intel & Stats */}
        <div className="w-full lg:w-[65%] p-8 md:p-12 flex flex-col justify-between relative">
          <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
            <ShieldCheck className="w-48 h-48 text-white" />
          </div>

          <div className="relative z-10">
            {/* Header */}
            <div className="mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1 bg-pink-600 text-white border-4 border-black font-black text-[10px] uppercase mb-4 -rotate-1 shadow-[4px_4px_0px_#000]">
                <Star className="w-3 h-3 fill-white" /> {profile.fileNumber}
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white italic tracking-tighter action-text leading-none mb-4">
                {profile.name}
              </h2>
              <div className="flex items-center gap-3">
                <div className="h-1 w-12 bg-blue-500 rounded-full"></div>
                <p className="text-blue-400 font-black text-lg md:text-xl uppercase tracking-widest italic">
                  {profile.subRole}
                </p>
              </div>
            </div>

            {/* Bento Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {/* Stats Column */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                  <Zap className="w-3 h-3 fill-indigo-500 text-indigo-500" /> Ability Scores
                </h4>
                {profile.stats.map((stat, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] font-black text-white uppercase tracking-wider">{stat.label}</span>
                      <span className="text-xs font-black text-indigo-400">{stat.value}%</span>
                    </div>
                    <div className="h-3 bg-black border-2 border-black rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${stat.value}%` }}
                        transition={{ duration: 1, delay: 0.8 + (i * 0.1) }}
                        className={`h-full ${stat.color} shadow-[0_0_10px_rgba(0,0,0,0.5)]`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Achievements Column */}
              <div className="bg-black/30 border-4 border-black rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute inset-0 halftone-bg opacity-10 pointer-events-none"></div>
                <h4 className="text-[10px] font-black text-yellow-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                  <Award className="w-3 h-3 fill-yellow-400 text-yellow-400" /> Achievements
                </h4>
                <ul className="space-y-3">
                  {profile.achievements.map((ach, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs font-bold text-slate-300">
                      <span className="text-indigo-500 mt-1">◈</span>
                      {ach}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Personnel Briefing */}
            <div className="mb-10">
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between p-4 bg-white/5 border-2 border-dashed border-slate-700 rounded-2xl hover:bg-white/10 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Info className="w-5 h-5 text-blue-400" />
                  <span className="text-xs font-black text-white uppercase tracking-widest">Access Personnel Dossier</span>
                </div>
                <motion.span animate={{ rotate: isExpanded ? 180 : 0 }}>
                  <ArrowLeft className="w-4 h-4 rotate-[-90deg]" />
                </motion.span>
              </button>
              
              <AnimatePresence>
                {isExpanded && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 p-6 bg-black/40 border-4 border-black rounded-3xl">
                      <p className="text-slate-300 font-bold text-sm leading-relaxed font-mono">
                        <span className="text-blue-500 mr-2">LOG_ENTRY:</span>
                        {profile.brief}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mission & Contact */}
            <div className="flex flex-col md:flex-row gap-6 items-stretch">
              <div className="flex-1 bg-indigo-600 border-4 border-black p-6 rounded-[2rem] shadow-[8px_8px_0px_#000] relative">
                <div className="absolute -top-3 -right-3 bg-white text-black w-8 h-8 rounded-full border-4 border-black flex items-center justify-center font-black text-lg">!</div>
                <h4 className="font-black text-white text-[10px] uppercase mb-2 flex items-center gap-2">
                  <Target className="w-3 h-3" /> Mission Objective
                </h4>
                <p className="text-white text-sm font-black italic leading-relaxed">
                  "{profile.objective}"
                </p>
              </div>

              <div className="flex flex-col gap-3 justify-center">
                <a 
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 px-6 py-3 bg-slate-800 border-4 border-black rounded-2xl font-black text-[10px] uppercase text-white shadow-[4px_4px_0px_#000] impact-btn"
                >
                  <Mail className="w-4 h-4 text-blue-400" /> Comm Link
                </a>
                {profile.instagram && (
                  <a 
                    href={profile.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 border-4 border-black rounded-2xl font-black text-[10px] uppercase text-white shadow-[4px_4px_0px_#000] impact-btn"
                  >
                    <Instagram className="w-4 h-4" /> Neural Net <ExternalLink className="w-3 h-3 ml-auto opacity-50" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Profile: React.FC<ProfileProps> = ({ onBack, onHome }) => {
  const profiles: ProfileData[] = [
    {
      name: "Ika Ni'amah Sari",
      role: "Developer",
      subRole: "Digital Education Specialist",
      photo: "https://assets.kompasiana.com/items/album/2026/02/02/whatsapp-image-2026-02-02-at-22-19-00-6980d07ec925c418366a33c2.jpeg?t=o&v=740&x=416",
      level: "LVL 99",
      color: "bg-yellow-400",
      fileNumber: "PERSONNEL FILE #001",
      email: "ika.niamah.2203316@students.um.ac.id",
      instagram: "https://www.instagram.com/ikkaniaa?igsh=MWRwbnJkcXAwNDRtZg==",
      objective: "Mengubah kompleksitas kimia menjadi petualangan visual yang tak terlupakan melalui ChemRate.",
      brief: "Mahasiswa Pendidikan Kimia UM yang berdedikasi tinggi dalam mengintegrasikan teknologi ke dalam pembelajaran. Kreator utama di balik platform ChemRate, ia percaya bahwa visualisasi adalah kunci untuk memahami dunia molekul yang tak kasat mata.",
      stats: [
        { label: "Chemistry Knowledge", value: 95, color: "bg-emerald-500" },
        { label: "Digital Design", value: 92, color: "bg-amber-500" },
        { label: "UX/UI Strategy", value: 88, color: "bg-yellow-500" },
        { label: "Pedagogy", value: 90, color: "bg-amber-400" }
      ],
      achievements: [
        "Lead Architect of ChemRate Platform",
        "UM Chemistry Education Innovator",
        "HOTS-Based Content Specialist",
        "Digital Media Integration Expert"
      ]
    },
    {
      name: "Dr. Herunata, S.Pd., M.Pd.",
      role: "Supervisor",
      subRole: "Chemistry Education Specialist",
      photo: "https://i1.rgstatic.net/ii/profile.image/908479518760960-1593609804177_Q512/Herunata-Herunata.jpg",
      level: "RANK MAX",
      color: "bg-amber-400",
      fileNumber: "MENTOR FILE #002",
      email: "herunata.fmipa@um.ac.id",
      objective: "Membimbing inovasi pendidikan kimia untuk melahirkan generasi pemikir kritis di era digital.",
      brief: "Pakar pendidikan kimia yang senantiasa mendorong batas inovasi pedagogis. Sebagai mentor, beliau memastikan setiap instrumen dalam ChemRate memenuhi standar akademik HOTS yang ketat demi kemajuan pendidikan sains di Indonesia.",
      stats: [
        { label: "Academic Research", value: 98, color: "bg-amber-500" },
        { label: "Pedagogical Theory", value: 96, color: "bg-yellow-500" },
        { label: "Mentorship", value: 99, color: "bg-amber-400" },
        { label: "Curriculum Design", value: 94, color: "bg-yellow-400" }
      ],
      achievements: [
        "Senior Lecturer at UM Chemistry Dept",
        "Published Educational Researcher",
        "Digital Pedagogy Consultant",
        "HOTS Assessment Specialist"
      ]
    },
    {
      name: "Dr. Nazriati, M.Si",
      role: "Validator",
      subRole: "Chemistry Content Expert",
      photo: "https://i1.rgstatic.net/ii/profile.image/794155542405121-1566352844441_Q512/Nazriati-Nazriati.jpg",
      level: "RANK MAX",
      color: "bg-emerald-400",
      fileNumber: "VALIDATOR FILE #003",
      email: "nazriati.fmipa@um.ac.id",
      objective: "Memvalidasi kelayakan materi dan kesesuaian instrumen penilaian agar berkualitas tinggi.",
      brief: "Dosen Senior dan pakar Kimia Fisika di Universitas Negeri Malang yang bertindak sebagai ahli validator konten. Beliau memastikan seluruh konsep kinetika kimia, pertanyaan HOTS, dan keselarasan instrumen dalam ChemRate akurat secara ilmiah dan memenuhi standar kurikulum sains nasional.",
      stats: [
        { label: "Chemistry Validation", value: 99, color: "bg-emerald-500" },
        { label: "Scientific Accuracy", value: 98, color: "bg-teal-500" },
        { label: "Content Quality", value: 97, color: "bg-emerald-400" },
        { label: "Academic Standards", value: 99, color: "bg-teal-400" }
      ],
      achievements: [
        "Senior Lecturer at UM Chemistry Dept",
        "Expert Validator of Educational Instruments",
        "Physical Chemistry & Materials Specialist",
        "Educational Assessment Auditor"
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 md:px-6">
      <motion.header 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center mb-20"
      >
        <div className="inline-flex items-center gap-3 px-6 py-2 bg-yellow-400 border-4 border-black rounded-full shadow-[6px_6px_0px_#000] mb-6 -rotate-1">
          <Zap className="w-6 h-6 text-black fill-black" />
          <span className="font-black text-black uppercase tracking-widest text-sm">Personnel Database</span>
        </div>
        <h1 className="text-6xl md:text-9xl font-black comic-font uppercase text-white action-text italic tracking-tighter mb-4">
          Hero <span className="text-yellow-400">Team</span>
        </h1>
        <p className="text-slate-300 font-bold max-w-2xl mx-auto text-lg">
          Para pemikir di balik layar yang merancang setiap misi dan tantangan di ChemRate.
        </p>
      </motion.header>

      <div className="space-y-24">
        {profiles.map((p, i) => (
          <ProfileCard key={i} profile={p} index={i} />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="flex flex-wrap gap-6 mt-24 justify-center"
      >
        <button 
          onClick={onBack} 
          className="group flex items-center gap-3 px-12 py-5 bg-white text-black border-4 border-black font-black uppercase text-sm shadow-[8px_8px_0px_#000] impact-btn"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Return to Base
        </button>
        <button 
          onClick={onHome} 
          className="group flex items-center gap-3 px-12 py-5 bg-yellow-400 text-black border-4 border-black font-black uppercase text-sm shadow-[10px_10px_0px_#000] impact-btn"
        >
          <Home className="w-5 h-5 group-hover:scale-110 transition-transform" />
          Main Lobby
        </button>
      </motion.div>

      <div className="mt-20 text-center">
         <div className="inline-flex items-center gap-4 bg-black/40 backdrop-blur-md px-8 py-3 rounded-full border-2 border-white/10">
            <span className="text-white/40 font-black text-[10px] uppercase tracking-[0.5em]">Education Innovation • UM Chemistry Department • 2026</span>
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse delay-75"></div>
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse delay-150"></div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Profile;

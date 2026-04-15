import { useEffect, useRef, useState } from 'react';
import { createRecord, getRecords } from '../../services/api';
import { useUser } from '../../context/UserContext';

export default function UploadRecord() {
  const { user } = useUser();
  const [recordType, setRecordType] = useState('Academics');
  const [isDeployed, setIsDeployed] = useState(true);
  const [isPublished, setIsPublished] = useState(true);
  const [file, setFile] = useState(null);
  const [recordTitle, setRecordTitle] = useState('');
  const [records, setRecords] = useState([]);
  const [isLoadingRecords, setIsLoadingRecords] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' });
  const fileInputRef = useRef(null);

  // === Type-specific form fields ===
  // Academics
  const [cgpa, setCgpa] = useState('');
  const [semester, setSemester] = useState('Semester 1');
  // DSA
  const [easy, setEasy] = useState('');
  const [medium, setMedium] = useState('');
  const [hard, setHard] = useState('');
  const [profileLink, setProfileLink] = useState('');
  // Projects
  const [projectTitle, setProjectTitle] = useState('');
  const [complexity, setComplexity] = useState('Basic');
  const [repoUrl, setRepoUrl] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  // Certifications
  const [platform, setPlatform] = useState('');
  const [certLevel, setCertLevel] = useState('');
  // Hackathons
  const [hackathonName, setHackathonName] = useState('');
  const [hackRole, setHackRole] = useState('');
  const [achievement, setAchievement] = useState('');
  const [hackSummary, setHackSummary] = useState('');
  // Research
  const [researchType, setResearchType] = useState('');
  const [journal, setJournal] = useState('');
  const [doi, setDoi] = useState('');

  const mapRecordType = (value) => {
    const typeMap = {
      Academics: 'academics',
      'DSA (Competitive Programming)': 'dsa',
      'Project Work': 'projects',
      Certification: 'certifications',
      Hackathon: 'hackathons',
      'Research Paper': 'research',
    };

    return typeMap[value] || value.toLowerCase();
  };

  const fetchRecords = async () => {
    if (!user?.id) return;
    setIsLoadingRecords(true);

    try {
      const response = await getRecords(user.id);
      setRecords(response?.data || []);
    } catch (error) {
      setRecords([]);
    } finally {
      setIsLoadingRecords(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [user?.id]);

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleClearFile = (e) => {
    e.stopPropagation();
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!recordTitle.trim()) {
      setSubmitMessage({ type: 'error', text: 'Record name is required.' });
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage({ type: '', text: '' });

    try {
      const payload = new FormData();
      const mappedType = mapRecordType(recordType);

      // Build type-specific metadata from controlled fields
      let metadata = { submittedAt: new Date().toISOString() };

      if (mappedType === 'academics') {
        metadata.cgpa = Number(cgpa) || 0;
        metadata.semester = semester;
      } else if (mappedType === 'dsa') {
        metadata.easy = Number(easy) || 0;
        metadata.medium = Number(medium) || 0;
        metadata.hard = Number(hard) || 0;
        metadata.profileLink = profileLink;
      } else if (mappedType === 'projects') {
        metadata.projectTitle = projectTitle;
        metadata.complexity = complexity.toLowerCase();
        metadata.deployed = isDeployed;
        metadata.repoUrl = repoUrl;
        metadata.description = projectDescription;
      } else if (mappedType === 'certifications') {
        metadata.platform = platform;
        metadata.level = certLevel;
      } else if (mappedType === 'hackathons') {
        metadata.hackathonName = hackathonName;
        metadata.role = hackRole;
        metadata.achievement = achievement;
        metadata.summary = hackSummary;
      } else if (mappedType === 'research') {
        metadata.researchType = researchType;
        metadata.published = isPublished;
        metadata.journal = journal;
        metadata.doi = doi;
      }

      payload.append('userId', user.id);
      payload.append('type', mappedType);
      payload.append('title', recordTitle.trim());
      payload.append('data', JSON.stringify(metadata));

      if (file) {
        payload.append('file', file);
      }

      await createRecord(payload);
      setSubmitMessage({ type: 'success', text: 'Record submitted successfully.' });

      // Reset common fields
      setRecordType('Academics');
      setRecordTitle('');
      setFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      // Reset type-specific fields
      setCgpa(''); setSemester('Semester 1');
      setEasy(''); setMedium(''); setHard(''); setProfileLink('');
      setProjectTitle(''); setComplexity('Basic'); setRepoUrl(''); setProjectDescription('');
      setPlatform(''); setCertLevel('');
      setHackathonName(''); setHackRole(''); setAchievement(''); setHackSummary('');
      setResearchType(''); setIsPublished(true); setJournal(''); setDoi('');

      await fetchRecords();
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        text: error.message || 'Failed to submit record.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-12 bg-surface">
      {/* Header */}
      <header className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tighter text-scholrx-navy">Upload Record</h2>
          <p className="text-on-surface-variant font-medium mt-1">Curate your professional and academic milestones.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-bold text-scholrx-navy">Alex Chen</p>
            <p className="text-xs text-on-surface-variant">B.Tech CS • Semester 6</p>
          </div>
          <img
            className="w-12 h-12 rounded-full border-2 border-white shadow-sm object-cover"
            alt="Alex Chen"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzcPkl2547q8jiaPq2XWOJoyHygPQJbvsf6KUo1SsphysGOAKVTEC82BaAo2bTrmjMtSm2E4cTMLhiE9unDzuyww3-0YEaUFpHMF1wGgDsV0zXScYKRXpFeTef3dEzAr0PZMHOMHfBeQbe1ACQIdszLeUspI8tvIZHId0ddLm-GD99D_p4YQscZVSEQBJyTRDc0xeeon0ptUvXNfaEEd-hjGqmRNPomcLWGaV5oBgAoDQ9-DKfXdjig5P9kISanWZmWmqMdlN0ses"
          />
        </div>
      </header>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-8 items-start">
        {/* Upload Form Section */}
        <section className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-xl p-8 shadow-sm">
          <form className="space-y-10" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-8">
              {/* Record Type Selection */}
              <div className="col-span-2 md:col-span-1">
                <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3">Record Type</label>
                <div className="relative">
                  <select 
                    value={recordType}
                    onChange={(e) => setRecordType(e.target.value)}
                    className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-primary px-4 py-3 appearance-none font-medium"
                  >
                    <option>Academics</option>
                    <option>DSA (Competitive Programming)</option>
                    <option>Project Work</option>
                    <option>Certification</option>
                    <option>Hackathon</option>
                    <option>Research Paper</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">expand_more</span>
                </div>
              </div>

              {/* Record Title */}
              <div className="col-span-2 md:col-span-1">
                <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3">Record Name</label>
                <input
                  className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-primary px-4 py-3 font-medium placeholder:text-outline-variant"
                  placeholder="e.g., Summer Semester Result"
                  type="text"
                  value={recordTitle}
                  onChange={(e) => setRecordTitle(e.target.value)}
                />
              </div>

              {/* Dynamic Content Sections */}
              {recordType === 'Academics' ? (
                /* Academic Details */
                <div className="col-span-2 border-t border-surface-container pt-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <h3 className="text-sm font-bold text-primary mb-6 flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">school</span>
                    Academic Details
                  </h3>
                  <div className="grid grid-cols-2 gap-8">
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3">Target CGPA</label>
                      <input className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-primary px-4 py-3 font-medium" placeholder="0.00" step="0.01" type="number" value={cgpa} onChange={(e) => setCgpa(e.target.value)} />
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3">Semester</label>
                      <div className="relative">
                        <select className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-primary px-4 py-3 appearance-none font-medium" value={semester} onChange={(e) => setSemester(e.target.value)}>
                          {[...Array(8)].map((_, i) => (
                            <option key={i + 1}>Semester {i + 1}</option>
                          ))}
                        </select>
                        <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">expand_more</span>
                      </div>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-3">Upload Marksheet (PDF)</label>
                      <div 
                        onClick={handleBrowseClick}
                        className="border-2 border-dashed border-outline-variant rounded-xl p-10 flex flex-col items-center justify-center bg-surface-container-low/50 hover:bg-surface-container-low transition-colors cursor-pointer group"
                      >
                        <input 
                          type="file" 
                          ref={fileInputRef} 
                          onChange={handleFileChange} 
                          className="hidden" 
                          accept=".pdf"
                        />
                        {file ? (
                          <div className="flex flex-col items-center text-center">
                            <span className="material-symbols-outlined text-4xl text-green-600 mb-2">check_circle</span>
                            <p className="text-sm font-bold text-on-surface">File Saved: {file.name}</p>
                            <div className="flex gap-3 mt-4">
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleBrowseClick(); }}
                                className="px-4 py-2 bg-primary-fixed/20 text-primary text-xs font-bold rounded-lg hover:bg-primary-fixed/40 transition-colors flex items-center gap-2"
                              >
                                <span className="material-symbols-outlined text-sm">edit</span>
                                Re-upload
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <span className="material-symbols-outlined text-4xl text-outline-variant group-hover:text-primary transition-colors mb-2">upload_file</span>
                            <p className="text-sm font-medium text-on-surface">Drag and drop or <span className="text-primary font-bold underline decoration-primary/30">browse files</span></p>
                            <p className="text-xs text-on-surface-variant mt-2">Maximum file size 10MB</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ) : recordType === 'DSA (Competitive Programming)' ? (
                /* DSA Proficiency Section */
                <div className="col-span-2 border-t border-surface-container pt-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <div className="flex items-center gap-3 text-primary font-bold mb-6">
                    <span className="material-symbols-outlined">terminal</span>
                    <span className="uppercase tracking-widest text-xs">Technical Proficiency</span>
                  </div>
                  
                  <div className="space-y-8">
                    {/* Platform Link */}
                    <div className="space-y-4">
                      <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest">Public Profile Identity</label>
                      <div className="relative group">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline-variant">link</span>
                        <input className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all rounded-t-lg outline-none font-medium placeholder:text-outline-variant" placeholder="https://leetcode.com/username" type="url" value={profileLink} onChange={(e) => setProfileLink(e.target.value)} />
                      </div>
                    </div>

                    {/* Solved Counts Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="bg-surface-container-low p-6 rounded-xl space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-on-tertiary-container uppercase tracking-tighter">Easy</span>
                          <span className="material-symbols-outlined text-tertiary">stat_1</span>
                        </div>
                        <input className="w-full bg-transparent border-none text-3xl font-bold text-on-surface focus:ring-0 p-0 placeholder:text-outline-variant/30" placeholder="0" type="number" value={easy} onChange={(e) => setEasy(e.target.value)} />
                        <p className="text-[10px] text-on-surface-variant font-medium">Verified count</p>
                      </div>
                      <div className="bg-secondary-container/30 p-6 rounded-xl space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-on-secondary-container uppercase tracking-tighter">Medium</span>
                          <span className="material-symbols-outlined text-secondary">stat_2</span>
                        </div>
                        <input className="w-full bg-transparent border-none text-3xl font-bold text-on-surface focus:ring-0 p-0 placeholder:text-outline-variant/30" placeholder="0" type="number" value={medium} onChange={(e) => setMedium(e.target.value)} />
                        <p className="text-[10px] text-on-surface-variant font-medium">Core competency</p>
                      </div>
                      <div className="bg-primary-container/30 p-6 rounded-xl space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-on-primary-container uppercase tracking-tighter">Hard</span>
                          <span className="material-symbols-outlined text-primary">stat_3</span>
                        </div>
                        <input className="w-full bg-transparent border-none text-3xl font-bold text-on-surface focus:ring-0 p-0 placeholder:text-outline-variant/30" placeholder="0" type="number" value={hard} onChange={(e) => setHard(e.target.value)} />
                        <p className="text-[10px] text-on-surface-variant font-medium">Advanced solving</p>
                      </div>
                    </div>

                    {/* Screenshot Upload */}
                    <div className="space-y-4">
                      <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest">Visual Verification</label>
                      <div 
                        onClick={handleBrowseClick}
                        className="relative group cursor-pointer border-2 border-dashed border-outline-variant/30 rounded-xl p-10 flex flex-col items-center justify-center hover:bg-surface-container-low transition-colors"
                      >
                        <input 
                          type="file" 
                          ref={fileInputRef} 
                          onChange={handleFileChange} 
                          className="hidden" 
                          accept="image/*"
                        />
                        {file ? (
                          <div className="flex flex-col items-center text-center">
                            <span className="material-symbols-outlined text-4xl text-green-600 mb-2">check_circle</span>
                            <p className="text-sm font-bold text-on-surface">Screenshot Saved: {file.name}</p>
                            <button 
                              onClick={(e) => { e.stopPropagation(); handleBrowseClick(); }}
                              className="mt-4 px-4 py-2 bg-primary-fixed/20 text-primary text-xs font-bold rounded-lg hover:bg-primary-fixed/40 transition-colors flex items-center gap-2"
                            >
                              <span className="material-symbols-outlined text-sm">edit</span>
                              Re-upload
                            </button>
                          </div>
                        ) : (
                          <>
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                              <span className="material-symbols-outlined text-primary text-3xl">cloud_upload</span>
                            </div>
                            <h3 className="text-sm font-bold text-on-surface mb-1">Upload Profile Screenshot</h3>
                            <p className="text-xs text-on-surface-variant text-center max-w-sm">PNG, JPG (Max 5MB)</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ) : recordType === 'Certification' ? (
                /* Certification Section */
                <div className="col-span-2 border-t border-surface-container pt-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <div className="flex items-center gap-3 text-primary font-bold mb-6">
                    <span className="material-symbols-outlined">verified</span>
                    <span className="uppercase tracking-widest text-xs">Professional Credential</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                    {/* Platform Input */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">Platform</label>
                      <div className="relative">
                        <input className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-primary px-4 py-4 text-on-surface placeholder:text-outline-variant transition-all rounded-t-lg font-medium" placeholder="e.g. Coursera, AWS, Google" type="text" value={platform} onChange={(e) => setPlatform(e.target.value)} />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline-variant">language</span>
                      </div>
                      <p className="text-[11px] text-on-surface-variant/70 mt-1 ml-1 italic">The institution that issued the credential.</p>
                    </div>

                    {/* Level Dropdown */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">Level</label>
                      <div className="relative">
                        <select className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-primary px-4 py-4 text-on-surface appearance-none transition-all rounded-t-lg font-medium" value={certLevel} onChange={(e) => setCertLevel(e.target.value)}>
                          <option disabled value="">Select proficiency level</option>
                          <option value="Foundational">Foundational</option>
                          <option value="Intermediate / Professional">Intermediate / Professional</option>
                          <option value="Advanced / Expert">Advanced / Expert</option>
                          <option value="Specialization Track">Specialization Track</option>
                        </select>
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline-variant pointer-events-none">expand_more</span>
                      </div>
                      <p className="text-[11px] text-on-surface-variant/70 mt-1 ml-1 italic">Used for weighting academic impact scores.</p>
                    </div>

                    {/* File Upload Section (Full Width) */}
                    <div className="md:col-span-2 flex flex-col gap-4">
                      <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest ml-1">Upload PDF Certificate</label>
                      <div 
                        onClick={handleBrowseClick}
                        className="group relative flex flex-col items-center justify-center w-full min-h-[220px] border-2 border-dashed border-outline-variant/30 rounded-xl bg-surface-container-low hover:bg-surface-container-high transition-all cursor-pointer"
                      >
                        <input 
                          type="file" 
                          ref={fileInputRef} 
                          onChange={handleFileChange} 
                          className="hidden" 
                          accept=".pdf"
                        />
                        {file ? (
                          <div className="flex flex-col items-center text-center p-8">
                            <span className="material-symbols-outlined text-5xl text-green-600 mb-4">verified</span>
                            <h3 className="text-lg font-bold text-on-surface">Certificate Saved: {file.name}</h3>
                            <button 
                              onClick={(e) => { e.stopPropagation(); handleBrowseClick(); }}
                              className="mt-6 px-6 py-2 bg-primary-fixed/20 text-primary text-xs font-bold rounded-lg hover:bg-primary-fixed/40 transition-colors flex items-center gap-2"
                            >
                              <span className="material-symbols-outlined text-sm">edit</span>
                              Change Certificate
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center text-center p-8">
                            <div className="w-16 h-16 rounded-full bg-secondary-container/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                              <span className="material-symbols-outlined text-on-secondary-container text-3xl">upload_file</span>
                            </div>
                            <h3 className="text-lg font-bold text-on-surface mb-1">Drag and drop certificate</h3>
                            <p className="text-sm text-on-surface-variant">Only PDF files are accepted. Max 10MB.</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Supplemental Note */}
                    <div className="md:col-span-2 bg-surface-container-low/50 border border-outline-variant/10 p-6 rounded-xl flex gap-4 items-start">
                      <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
                      <div>
                        <h4 className="text-sm font-bold text-on-surface mb-1">Verification Processing</h4>
                        <p className="text-xs text-on-surface-variant leading-relaxed">
                          ScholrX utilizes automated OCR and direct verification links to validate your certification. Processing typically takes 2-4 minutes before appearing in your Records Vault.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : recordType === 'Project Work' ? (
                /* Project Work Section */
                <div className="col-span-2 border-t border-surface-container pt-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <div className="flex items-center gap-3 text-primary font-bold mb-8">
                    <span className="material-symbols-outlined">deployed_code</span>
                    <span className="uppercase tracking-widest text-xs">Technical Milestone</span>
                  </div>

                  <div className="space-y-12">
                    {/* Project Identity */}
                    <div className="grid grid-cols-12 gap-8">
                      <div className="col-span-12 md:col-span-4">
                        <h3 className="text-lg font-bold mb-2 text-on-surface">Project Identity</h3>
                        <p className="text-sm text-on-surface-variant leading-relaxed">Define the primary characteristics of your project work for the records.</p>
                      </div>
                      <div className="col-span-12 md:col-span-8 space-y-8">
                        {/* Title Input */}
                        <div className="group">
                          <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Project Title</label>
                          <input className="w-full bg-surface-container-highest/50 border-0 border-b-2 border-outline-variant/30 focus:border-primary focus:ring-0 transition-all px-4 py-4 text-xl font-bold text-on-surface placeholder:text-outline-variant/40 rounded-t-lg" placeholder="e.g., Quantum Computing Simulator" type="text" value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} />
                        </div>
                        {/* Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="group">
                            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Complexity Tier</label>
                            <div className="relative">
                              <select className="w-full appearance-none bg-surface-container-highest/50 border-0 border-b-2 border-outline-variant/30 focus:border-primary focus:ring-0 px-4 py-4 font-medium text-on-surface rounded-t-lg" value={complexity} onChange={(e) => setComplexity(e.target.value)}>
                                <option>Basic</option>
                                <option>Medium</option>
                                <option>Advanced</option>
                              </select>
                              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">unfold_more</span>
                            </div>
                          </div>
                          <div className="group">
                            <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Currently Deployed</label>
                            <div className="flex gap-2 p-1.5 bg-surface-container-low rounded-xl w-fit">
                              <button 
                                type="button"
                                onClick={() => setIsDeployed(true)}
                                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${isDeployed ? 'bg-surface shadow-sm text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
                              >
                                Yes
                              </button>
                              <button 
                                type="button"
                                onClick={() => setIsDeployed(false)}
                                className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${!isDeployed ? 'bg-surface shadow-sm text-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
                              >
                                No
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="h-px bg-surface-container-highest w-full" />

                    {/* Technical Context */}
                    <div className="grid grid-cols-12 gap-8">
                      <div className="col-span-12 md:col-span-4">
                        <h3 className="text-lg font-bold mb-2 text-on-surface">Technical Context</h3>
                        <p className="text-sm text-on-surface-variant leading-relaxed">Provide external validation links and an editorial summary of the project goals.</p>
                      </div>
                      <div className="col-span-12 md:col-span-8 space-y-8">
                        {/* Project URL */}
                        <div className="group">
                          <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Repository / Live URL</label>
                          <div className="flex items-center gap-3 bg-surface-container-low border-0 border-b-2 border-outline-variant/30 focus-within:border-primary transition-all px-4 rounded-t-lg">
                            <span className="material-symbols-outlined text-outline-variant">link</span>
                            <input className="w-full bg-transparent border-none focus:ring-0 py-4 font-medium text-on-surface placeholder:text-outline-variant/40" placeholder="https://github.com/scholrx/project" type="url" value={repoUrl} onChange={(e) => setRepoUrl(e.target.value)} />
                          </div>
                        </div>
                        {/* Description */}
                        <div className="group">
                          <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Narrative Description</label>
                          <textarea 
                            className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant/30 focus:border-primary focus:ring-0 px-4 py-4 font-medium text-on-surface placeholder:text-outline-variant/40 rounded-t-lg leading-relaxed outline-none" 
                            placeholder="Detail the technical architecture, problem statement, and outcomes..." 
                            rows="4"
                            value={projectDescription}
                            onChange={(e) => setProjectDescription(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : recordType === 'Hackathon' ? (
                /* Hackathon Section */
                <div className="col-span-2 border-t border-surface-container pt-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <div className="flex items-center gap-3 text-primary font-bold mb-8">
                    <span className="material-symbols-outlined">workspace_premium</span>
                    <span className="uppercase tracking-widest text-xs">Innovation Achievement</span>
                  </div>

                  <div className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                      {/* Hackathon Name */}
                      <div className="space-y-3 group">
                        <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant group-focus-within:text-primary transition-colors">Hackathon Name</label>
                        <div className="border-0 border-b-2 border-outline-variant/30 focus-within:border-primary transition-all">
                          <input className="w-full bg-transparent border-none px-0 py-3 focus:ring-0 text-lg font-medium placeholder:text-outline-variant/40" placeholder="e.g. Global AI Innovate 2024" type="text" value={hackathonName} onChange={(e) => setHackathonName(e.target.value)} />
                        </div>
                      </div>

                      {/* Role Selection */}
                      <div className="space-y-3 group">
                        <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant group-focus-within:text-primary transition-colors">Your Role</label>
                        <div className="border-0 border-b-2 border-outline-variant/30 focus-within:border-primary transition-all relative font-medium">
                          <select className="w-full bg-transparent border-none px-0 py-3 focus:ring-0 text-lg font-medium appearance-none cursor-pointer" value={hackRole} onChange={(e) => setHackRole(e.target.value)}>
                            <option disabled value="">Select participation role</option>
                            <option value="Lead Developer">Lead Developer</option>
                            <option value="UI/UX Designer">UI/UX Designer</option>
                            <option value="Product Manager">Product Manager</option>
                            <option value="Data Scientist">Data Scientist</option>
                            <option value="Back-end Engineer">Back-end Engineer</option>
                          </select>
                          <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
                        </div>
                      </div>

                      {/* Achievement / Rank */}
                      <div className="md:col-span-2 space-y-3 group">
                        <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant group-focus-within:text-primary transition-colors">Achievement / Rank</label>
                        <div className="border-0 border-b-2 border-outline-variant/30 focus-within:border-primary transition-all">
                          <input className="w-full bg-transparent border-none px-0 py-3 focus:ring-0 text-lg font-medium placeholder:text-outline-variant/40" placeholder="e.g. First Place Winner - Best Use of Cloud API" type="text" value={achievement} onChange={(e) => setAchievement(e.target.value)} />
                        </div>
                      </div>

                      {/* Summary */}
                      <div className="md:col-span-2 space-y-3 group">
                        <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant group-focus-within:text-primary transition-colors">Brief Project Summary</label>
                        <div className="border-0 border-b-2 border-outline-variant/30 focus-within:border-primary transition-all">
                          <textarea className="w-full bg-transparent border-none px-0 py-3 focus:ring-0 text-lg font-medium placeholder:text-outline-variant/40 resize-none" placeholder="Describe the problem you solved and the tech stack used..." rows="3" value={hackSummary} onChange={(e) => setHackSummary(e.target.value)}></textarea>
                        </div>
                      </div>
                    </div>

                    {/* File Upload Area */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div 
                        onClick={handleBrowseClick}
                        className="lg:col-span-2 bg-surface-container-low/50 rounded-xl p-8 border-2 border-dashed border-outline-variant/20 flex flex-col items-center justify-center text-center group hover:bg-surface-container-high transition-all cursor-pointer"
                      >
                        <input 
                          type="file" 
                          ref={fileInputRef} 
                          onChange={handleFileChange} 
                          className="hidden" 
                        />
                        {file ? (
                          <div className="flex flex-col items-center">
                            <span className="material-symbols-outlined text-4xl text-green-600 mb-2">check_circle</span>
                            <p className="font-bold text-on-surface">Proof Saved: {file.name}</p>
                            <button 
                              onClick={(e) => { e.stopPropagation(); handleBrowseClick(); }}
                              className="mt-4 px-4 py-2 bg-primary-fixed/20 text-primary text-xs font-bold rounded-lg hover:bg-primary-fixed/40 transition-colors"
                            >
                              Re-upload
                            </button>
                          </div>
                        ) : (
                          <>
                            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                              <span className="material-symbols-outlined text-primary text-3xl">upload_file</span>
                            </div>
                            <h4 className="font-bold text-on-surface mb-1 text-sm uppercase tracking-tight">Upload Certificate or Proof</h4>
                            <p className="text-xs text-on-surface-variant">PDF, JPG or PNG up to 10MB</p>
                          </>
                        )}
                      </div>
                      {/* Descriptive Card */}
                      <div className="bg-primary-container/40 rounded-xl p-8 relative overflow-hidden flex flex-col justify-end">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                          <span className="material-symbols-outlined text-[60px]">workspace_premium</span>
                        </div>
                        <p className="text-on-primary-fixed-variant font-bold text-lg leading-tight uppercase tracking-tighter">Verified Achievement</p>
                        <p className="text-on-primary-fixed-variant text-[10px] mt-2 opacity-80 font-medium">Records verified via official curator channels.</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : recordType === 'Research Paper' ? (
                /* Research Paper Section */
                <div className="col-span-2 border-t border-surface-container pt-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <div className="flex items-center gap-3 text-primary font-bold mb-8">
                    <span className="material-symbols-outlined">menu_book</span>
                    <span className="uppercase tracking-widest text-xs">Scholarly Contribution</span>
                  </div>

                  <div className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Research Type */}
                      <div className="space-y-3 group">
                        <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant group-focus-within:text-primary transition-colors ml-1">Research Type</label>
                        <input className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-4 rounded-t-lg transition-all text-on-surface font-medium placeholder:text-outline-variant/40" placeholder="e.g. Empirical Study, Literature Review" type="text" value={researchType} onChange={(e) => setResearchType(e.target.value)} />
                      </div>
                      {/* Published Toggle */}
                      <div className="space-y-3 bg-white/50 p-4 rounded-xl border border-outline-variant/10">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1 block mb-2">Published Status</label>
                        <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-full w-fit">
                          <button 
                            type="button"
                            onClick={() => setIsPublished(true)}
                            className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${isPublished ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
                          >
                            Yes
                          </button>
                          <button 
                            type="button"
                            onClick={() => setIsPublished(false)}
                            className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${!isPublished ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
                          >
                            No
                          </button>
                        </div>
                      </div>
                      {/* Journal Name */}
                      <div className="md:col-span-2 space-y-3">
                        <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">Journal / Conference Name</label>
                        <input className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 px-4 py-4 rounded-t-lg transition-all text-on-surface font-medium placeholder:text-outline-variant/40" placeholder="International Journal of Computing and Informatics" type="text" value={journal} onChange={(e) => setJournal(e.target.value)} />
                      </div>
                      {/* DOI Link */}
                      <div className="md:col-span-2 space-y-3">
                        <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1">DOI Link / URL</label>
                        <div className="relative">
                          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant/60">link</span>
                          <input className="w-full bg-surface-container-low border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 pl-12 pr-4 py-4 rounded-t-lg transition-all text-on-surface font-medium placeholder:text-outline-variant/40" placeholder="https://doi.org/10.1016/j.scholrx.2024.01" type="url" value={doi} onChange={(e) => setDoi(e.target.value)} />
                        </div>
                      </div>
                      {/* File Upload Zone */}
                      <div className="md:col-span-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1 mb-3 block">Manuscript (PDF)</label>
                        <div 
                          onClick={handleBrowseClick}
                          className="border-2 border-dashed border-outline-variant/20 bg-surface-container-low rounded-xl p-10 text-center group cursor-pointer hover:bg-white transition-all shadow-sm hover:shadow-md"
                        >
                          <input 
                            type="file" 
                            ref={fileInputRef} 
                            onChange={handleFileChange} 
                            className="hidden" 
                            accept=".pdf"
                          />
                          {file ? (
                            <div className="flex flex-col items-center">
                              <span className="material-symbols-outlined text-4xl text-green-600 mb-2">check_circle</span>
                              <p className="font-bold text-on-surface">Manuscript Saved: {file.name}</p>
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleBrowseClick(); }}
                                className="mt-4 px-4 py-2 bg-primary-fixed/20 text-primary text-xs font-bold rounded-lg hover:bg-primary-fixed/40 transition-colors"
                              >
                                Change Binary
                              </button>
                            </div>
                          ) : (
                            <>
                              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-primary text-3xl">upload_file</span>
                              </div>
                              <h4 className="font-bold text-primary mb-1 text-sm uppercase tracking-tighter">Upload PDF Document</h4>
                              <p className="text-xs text-on-surface-variant">Drag and drop or <span className="text-primary underline font-semibold">browse files</span></p>
                              <p className="text-[10px] mt-4 text-outline-variant font-semibold">MAXIMUM FILE SIZE: 25MB</p>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Contextual Insight */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-2 bg-primary-container/20 rounded-xl p-6 flex items-start gap-4 border border-outline-variant/10">
                        <div className="bg-primary/10 p-3 rounded-lg text-primary">
                          <span className="material-symbols-outlined text-sm">auto_awesome</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-primary text-sm uppercase tracking-tight">Smart SPI Detection</h4>
                          <p className="text-xs text-on-surface-variant leading-relaxed mt-1">Uploading this paper may grant up to 240 Scholastic Performance Index (SPI) points upon curator verification.</p>
                        </div>
                      </div>
                      <div className="bg-surface-container-low rounded-xl p-6 flex flex-col justify-center border border-outline-variant/5">
                        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Vault Privacy</p>
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                          <span className="text-xs font-bold text-on-surface tracking-tighter uppercase">Encrypted Storage</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Placeholder for other types */
                <div className="col-span-2 border-t border-surface-container pt-8 text-center py-12">
                  <span className="material-symbols-outlined text-4xl text-outline-variant mb-4">construction</span>
                  <p className="text-on-surface-variant font-medium">Interface for {recordType} is coming soon.</p>
                </div>
              )}
            </div>
            <div className="flex justify-end pt-4">
              <button className="bg-linear-to-br from-primary to-primary-dim text-on-primary px-10 py-4 rounded-xl font-bold tracking-tight shadow-xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Record for Verification'}
              </button>
            </div>
            {submitMessage.text ? (
              <p
                className={`text-sm font-medium ${
                  submitMessage.type === 'success' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {submitMessage.text}
              </p>
            ) : null}
          </form>
        </section>

        {/* Guide/Status Sidebar */}
        <aside className="col-span-12 lg:col-span-4 space-y-8">
          {/* Verification Guide */}
          <div className="bg-scholrx-navy text-on-primary p-8 rounded-xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-4">Verification Flow</h3>
              <p className="text-primary-fixed/80 text-sm leading-relaxed mb-6">Records uploaded are verified by department curators within 48 hours. Ensure clear PDF scans for faster approval.</p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary-fixed text-primary flex items-center justify-center text-xs font-extrabold">1</span>
                  <span className="text-xs font-bold uppercase tracking-wide">Submission Received</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary-fixed/20 text-primary-fixed flex items-center justify-center text-xs font-extrabold">2</span>
                  <span className="text-xs font-bold uppercase tracking-wide opacity-60">Manual Auditor Check</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary-fixed/20 text-primary-fixed flex items-center justify-center text-xs font-extrabold">3</span>
                  <span className="text-xs font-bold uppercase tracking-wide opacity-60">Verified Credential Issued</span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 -right-8 opacity-10">
              <span className="material-symbols-outlined text-[180px]">verified_user</span>
            </div>
          </div>
          {/* Tip Card */}
          <div className="bg-tertiary-container text-on-tertiary-container p-6 rounded-xl">
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-tertiary">lightbulb</span>
              <div>
                <p className="text-sm font-bold">Pro Tip</p>
                <p className="text-xs opacity-80 mt-1">Linking your GitHub or Portfolio to project uploads increases your 'Employability Index' score by 15%.</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Previous Uploads Table */}
      <section className="mt-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-2xl font-extrabold tracking-tight text-scholrx-navy">Recent Activity</h3>
            <p className="text-on-surface-variant text-sm mt-1">Real-time status of your academic portfolio.</p>
          </div>
          <button className="text-primary font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
            View Entire Vault
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
        {isLoadingRecords ? (
          <div className="bg-surface-container-low rounded-xl p-10 text-center">
            <p className="text-on-surface-variant font-medium">Loading records...</p>
          </div>
        ) : records.length === 0 ? (
          <div className="bg-surface-container-low rounded-xl p-10 text-center">
            <p className="text-on-surface-variant font-medium">No records found.</p>
          </div>
        ) : (
          <div className="bg-surface-container-low rounded-xl overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-surface-container-highest">
                  <th className="px-8 py-5 text-left text-xs font-extrabold uppercase tracking-widest text-on-surface-variant">Record Name</th>
                  <th className="px-8 py-5 text-left text-xs font-extrabold uppercase tracking-widest text-on-surface-variant">Category</th>
                  <th className="px-8 py-5 text-left text-xs font-extrabold uppercase tracking-widest text-on-surface-variant">Date Uploaded</th>
                  <th className="px-8 py-5 text-left text-xs font-extrabold uppercase tracking-widest text-on-surface-variant">Status</th>
                  <th className="px-8 py-5 text-right text-xs font-extrabold uppercase tracking-widest text-on-surface-variant">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container">
                {records.map((record) => (
                  <tr
                    key={record.id}
                    className="bg-surface-container-lowest hover:bg-surface-bright transition-colors group"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-primary">
                          <span className="material-symbols-outlined">article</span>
                        </div>
                        <div>
                          <p className="font-bold text-on-surface">{record.title}</p>
                          <p className="text-xs text-on-surface-variant">Record ID: {record.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-sm font-medium bg-surface-container px-3 py-1 rounded-full text-secondary">
                        {record.type}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-sm text-on-surface-variant">
                      {new Date(record.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2 text-on-surface font-bold text-sm">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        {record.status}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="p-2 rounded-lg hover:bg-surface-container transition-colors text-on-surface-variant">
                        <span className="material-symbols-outlined">more_vert</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

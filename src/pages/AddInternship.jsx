import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { 
  Plus, 
  ArrowLeft, 
  Save, 
  X, 
  Calendar, 
  Search, 
  User, 
  GraduationCap, 
  Bold, 
  Italic, 
  Underline, 
  List, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  Link2, 
  Image as ImageIcon,
  CheckCircle,
  AlertCircle,
  Clock,
  ChevronDown,
  DollarSign
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

// --- Custom Components ---

const SearchableSelect = ({ label, options, placeholder, value, onChange, error, icon: Icon }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt => 
    opt.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-2 relative" ref={wrapperRef}>
      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{label}</label>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full p-4 bg-gray-50 border-2 rounded-2xl cursor-pointer flex items-center justify-between transition-all ${
          isOpen ? 'border-primary ring-4 ring-primary/5 bg-white' : error ? 'border-danger/30' : 'border-transparent hover:border-gray-200'
        }`}
      >
        <div className="flex items-center">
          {Icon && <Icon className="w-5 h-5 mr-3 text-gray-400" />}
          <span className={`text-sm font-bold ${value ? 'text-gray-800' : 'text-gray-400'}`}>
            {value ? options.find(o => o.value === value)?.label : placeholder}
          </span>
        </div>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </div>
      
      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-gray-100 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          <div className="p-3 border-b border-gray-50">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                autoFocus
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border-0 rounded-xl text-xs font-bold focus:ring-0"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="max-h-60 overflow-y-auto">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => (
                <div 
                  key={opt.value}
                  onClick={() => { onChange(opt.value); setIsOpen(false); setSearchTerm(''); }}
                  className="px-6 py-3 hover:bg-primary hover:text-white text-xs font-bold text-gray-700 cursor-pointer transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center">
                    {opt.avatar && <img src={opt.avatar} className="w-6 h-6 rounded-full mr-3 border border-gray-100" alt="" />}
                    {opt.label}
                  </div>
                  {value === opt.value && <CheckCircle className="w-4 h-4" />}
                </div>
              ))
            ) : (
              <div className="px-6 py-4 text-xs font-bold text-gray-400 italic">No results found</div>
            )}
          </div>
        </div>
      )}
      {error && <p className="text-[10px] font-bold text-danger ml-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" /> {error}</p>}
    </div>
  );
};

const RichTextEditor = ({ value, onChange, error }) => {
  const [charCount, setCharCount] = useState(0);
  const editorRef = useRef(null);

  const execCommand = (command, val = null) => {
    document.execCommand(command, false, val);
  };

  const handleInput = () => {
    const text = editorRef.current.innerText;
    setCharCount(text.length);
    onChange(editorRef.current.innerHTML);
  };

  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Internship Description</label>
      <div className={`rounded-[2rem] border-2 overflow-hidden transition-all ${error ? 'border-danger/30' : 'border-transparent bg-gray-50 hover:border-gray-200'}`}>
        {/* Toolbar */}
        <div className="bg-white border-b border-gray-50 p-2 flex flex-wrap items-center gap-1 sticky top-0 z-20">
          <button type="button" onClick={() => execCommand('bold')} className="p-2 hover:bg-gray-50 rounded-xl text-gray-600" title="Bold"><Bold className="w-4 h-4" /></button>
          <button type="button" onClick={() => execCommand('italic')} className="p-2 hover:bg-gray-50 rounded-xl text-gray-600" title="Italic"><Italic className="w-4 h-4" /></button>
          <button type="button" onClick={() => execCommand('underline')} className="p-2 hover:bg-gray-50 rounded-xl text-gray-600" title="Underline"><Underline className="w-4 h-4" /></button>
          <div className="w-px h-4 bg-gray-100 mx-1"></div>
          <button type="button" onClick={() => execCommand('insertUnorderedList')} className="p-2 hover:bg-gray-50 rounded-xl text-gray-600" title="Bullet List"><List className="w-4 h-4" /></button>
          <div className="w-px h-4 bg-gray-100 mx-1"></div>
          <button type="button" onClick={() => execCommand('justifyLeft')} className="p-2 hover:bg-gray-50 rounded-xl text-gray-600" title="Align Left"><AlignLeft className="w-4 h-4" /></button>
          <button type="button" onClick={() => execCommand('justifyCenter')} className="p-2 hover:bg-gray-50 rounded-xl text-gray-600" title="Align Center"><AlignCenter className="w-4 h-4" /></button>
          <button type="button" onClick={() => execCommand('justifyRight')} className="p-2 hover:bg-gray-50 rounded-xl text-gray-600" title="Align Right"><AlignRight className="w-4 h-4" /></button>
          <div className="w-px h-4 bg-gray-100 mx-1"></div>
          <button type="button" onClick={() => execCommand('createLink', prompt('Enter URL'))} className="p-2 hover:bg-gray-50 rounded-xl text-gray-600" title="Link"><Link2 className="w-4 h-4" /></button>
          <button type="button" className="p-2 hover:bg-gray-50 rounded-xl text-gray-600" title="Upload Image"><ImageIcon className="w-4 h-4" /></button>
        </div>
        {/* Editor Area */}
        <div 
          ref={editorRef}
          contentEditable
          onInput={handleInput}
          placeholder="Write a brief internship description (100–200 words)"
          className="p-8 min-h-[250px] outline-none text-sm text-gray-700 leading-relaxed font-medium empty:before:content-[attr(placeholder)] empty:before:text-gray-400"
        ></div>
        {/* Footer */}
        <div className="bg-white/50 px-6 py-3 border-t border-gray-50 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          <span>Words: {value.split(/\s+/).filter(w => w.length > 0).length}</span>
          <span>Characters: {charCount}</span>
        </div>
      </div>
      {error && <p className="text-[10px] font-bold text-danger ml-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" /> {error}</p>}
    </div>
  );
};

// --- Main Page Component ---

const AddInternship = () => {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    title: '',
    type: 'Within Ashoka',
    internshipWith: 'Faculty',
    semester: '',
    programme: '',
    faculty: '',
    description: '',
    dateFrom: '',
    dateTo: '',
    isPaid: false,
    amount: '',
    currency: 'INR'
  });

  const [errors, setErrors] = useState({});

  // Mock Auto-save
  useEffect(() => {
    const timer = setTimeout(() => {
      if (formData.title) {
        setIsAutoSaving(true);
        setTimeout(() => setIsAutoSaving(false), 1000);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [formData]);

  const validate = () => {
    const newErrors = {};
    if (!formData.title) newErrors.title = 'Internship Title is required';
    if (!formData.semester) newErrors.semester = 'Please select a semester';
    if (!formData.programme) newErrors.programme = 'Academic Programme is required';
    if (!formData.faculty) newErrors.faculty = 'Please select a faculty member';
    if (!formData.description || formData.description === '<br>') newErrors.description = 'Description is required';
    if (!formData.dateFrom) newErrors.dateFrom = 'Start date is required';
    if (!formData.dateTo) newErrors.dateTo = 'End date is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      addToast('Please fix the errors before submitting', 'error');
      return;
    }

    if (!window.confirm('Are you sure you want to submit this internship application?')) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      addToast('Internship application submitted successfully!', 'success');
      navigate('/requests/internship');
    }, 2000);
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-8 pb-32 md:pb-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <button 
              onClick={() => navigate('/requests/internship')}
              className="flex items-center text-xs font-black text-gray-400 uppercase tracking-widest hover:text-primary transition-colors mb-4 group"
            >
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Internship List
            </button>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">Add New Internship</h1>
            <p className="text-sm font-bold text-danger flex items-center">
              <AlertCircle className="w-4 h-4 mr-1.5" />
              Please provide information about your internships other than Teaching Practicum and Independent Study Modules.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            {isAutoSaving && (
              <div className="flex items-center text-[10px] font-black text-primary uppercase tracking-widest animate-pulse">
                <Clock className="w-3 h-3 mr-1" /> Saving Draft...
              </div>
            )}
          </div>
        </div>

        {/* Main Form Container */}
        <form onSubmit={handleSubmit} className="bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200/50 border border-gray-100 overflow-hidden animate-in slide-in-from-bottom-4 duration-700">
          <div className="p-8 md:p-12 space-y-10">
            
            {/* Row 1: Title */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Internship Title</label>
              <input 
                type="text" 
                placeholder="Enter Internship Title"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className={`w-full p-5 bg-gray-50 border-2 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 transition-all outline-none ${
                  errors.title ? 'border-danger/30 bg-red-50/10' : 'border-transparent hover:border-gray-200 focus:border-primary focus:bg-white'
                }`}
              />
              {errors.title && <p className="text-[10px] font-bold text-danger ml-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" /> {errors.title}</p>}
            </div>

            {/* Row 2: Types & With */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Internship Type</label>
                <div className="flex flex-col md:flex-row gap-4">
                  {['Within Ashoka', 'Outside Ashoka'].map(type => (
                    <label key={type} className={`flex-1 flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      formData.type === type ? 'border-primary bg-primary/5' : 'border-gray-50 bg-gray-50 hover:border-gray-200'
                    }`}>
                      <span className={`text-xs font-black uppercase tracking-widest ${formData.type === type ? 'text-primary' : 'text-gray-500'}`}>{type}</span>
                      <input 
                        type="radio" 
                        className="hidden" 
                        name="type" 
                        checked={formData.type === type}
                        onChange={() => setFormData({...formData, type})}
                      />
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${formData.type === type ? 'border-primary' : 'border-gray-300'}`}>
                        {formData.type === type && <div className="w-2.5 h-2.5 bg-primary rounded-full"></div>}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Internship With</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {['Faculty', 'Center', 'Administrative Department'].map(withType => (
                    <label key={withType} className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 cursor-pointer transition-all text-center ${
                      formData.internshipWith === withType ? 'border-primary bg-primary/5' : 'border-gray-50 bg-gray-50 hover:border-gray-200'
                    }`}>
                      <span className={`text-[9px] font-black uppercase tracking-tight ${formData.internshipWith === withType ? 'text-primary' : 'text-gray-400'}`}>{withType}</span>
                      <input 
                        type="radio" 
                        className="hidden" 
                        name="internshipWith" 
                        checked={formData.internshipWith === withType}
                        onChange={() => setFormData({...formData, internshipWith: withType})}
                      />
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 3: Semester & Programme & Faculty */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Internship Semester</label>
                <div className="relative">
                  <select 
                    value={formData.semester}
                    onChange={(e) => setFormData({...formData, semester: e.target.value})}
                    className={`w-full p-4 bg-gray-50 border-2 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 transition-all outline-none appearance-none ${
                      errors.semester ? 'border-danger/30' : 'border-transparent hover:border-gray-200'
                    }`}
                  >
                    <option value="">Select Semester</option>
                    <option>Summer 2025</option>
                    <option>Monsoon 2025</option>
                    <option>Spring 2026</option>
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
                {errors.semester && <p className="text-[10px] font-bold text-danger ml-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" /> {errors.semester}</p>}
              </div>

              <SearchableSelect 
                label="Academic Programme"
                placeholder="Search Programme"
                icon={GraduationCap}
                value={formData.programme}
                error={errors.programme}
                options={[
                  { value: 'cs', label: 'Computer Science' },
                  { value: 'econ', label: 'Economics' },
                  { value: 'math', label: 'Mathematics' },
                  { value: 'philo', label: 'Philosophy' },
                ]}
                onChange={(val) => setFormData({...formData, programme: val})}
              />

              <SearchableSelect 
                label="Faculty Member"
                placeholder="Search Faculty"
                icon={User}
                value={formData.faculty}
                error={errors.faculty}
                options={[
                  { value: 'arnab', label: 'Dr. Arnab Kumar', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arnab' },
                  { value: 'sarah', label: 'Prof. Sarah Miller', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
                  { value: 'james', label: 'Dr. James Wilson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James' },
                ]}
                onChange={(val) => setFormData({...formData, faculty: val})}
              />
            </div>

            {/* Row 4: Description */}
            <RichTextEditor 
              value={formData.description}
              error={errors.description}
              onChange={(val) => setFormData({...formData, description: val})}
            />

            {/* Row 5: Duration & Paid Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pt-4">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Internship Duration</label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative">
                    <Calendar className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    <input 
                      type="date" 
                      value={formData.dateFrom}
                      onChange={(e) => setFormData({...formData, dateFrom: e.target.value})}
                      className={`w-full p-4 pl-12 bg-gray-50 border-2 rounded-2xl text-xs font-bold focus:ring-4 focus:ring-primary/5 transition-all outline-none ${
                        errors.dateFrom ? 'border-danger/30' : 'border-transparent'
                      }`} 
                    />
                  </div>
                  <div className="relative">
                    <Calendar className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    <input 
                      type="date" 
                      value={formData.dateTo}
                      onChange={(e) => setFormData({...formData, dateTo: e.target.value})}
                      className={`w-full p-4 pl-12 bg-gray-50 border-2 rounded-2xl text-xs font-bold focus:ring-4 focus:ring-primary/5 transition-all outline-none ${
                        errors.dateTo ? 'border-danger/30' : 'border-transparent'
                      }`} 
                    />
                  </div>
                </div>
                {(errors.dateFrom || errors.dateTo) && <p className="text-[10px] font-bold text-danger ml-1 flex items-center"><AlertCircle className="w-3 h-3 mr-1" /> Both start and end dates are required</p>}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Stipend Details</label>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={formData.isPaid}
                      onChange={(e) => setFormData({...formData, isPaid: e.target.checked})}
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    <span className="ml-3 text-xs font-bold text-gray-700">Paid Internship</span>
                  </label>
                </div>
                
                {formData.isPaid && (
                  <div className="grid grid-cols-3 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="col-span-2 relative">
                      <DollarSign className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input 
                        type="number" 
                        placeholder="Amount"
                        value={formData.amount}
                        onChange={(e) => setFormData({...formData, amount: e.target.value})}
                        className="w-full p-4 pl-12 bg-gray-50 border-2 border-transparent rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary focus:bg-white outline-none transition-all"
                      />
                    </div>
                    <div className="relative">
                      <select 
                        value={formData.currency}
                        onChange={(e) => setFormData({...formData, currency: e.target.value})}
                        className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl text-xs font-black focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none appearance-none"
                      >
                        <option>INR</option>
                        <option>USD</option>
                        <option>EUR</option>
                      </select>
                      <ChevronDown className="w-3 h-3 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Form Footer */}
          <div className="px-12 py-8 bg-gray-50/50 border-t border-gray-100 flex items-center justify-end space-x-4 sticky bottom-0 z-30 backdrop-blur-md">
            <button 
              type="button"
              onClick={() => navigate('/requests/internship')}
              className="px-8 py-4 bg-white border-2 border-gray-200 text-gray-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 hover:border-gray-300 transition-all active:scale-95"
            >
              Discard Changes
            </button>
            <button 
              type="submit"
              disabled={isLoading}
              className="px-12 py-4 bg-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/40 transform hover:-translate-y-0.5 transition-all flex items-center justify-center space-x-3 active:scale-95 disabled:opacity-70"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Submit Internship</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default AddInternship;

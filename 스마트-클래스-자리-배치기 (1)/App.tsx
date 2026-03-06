
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { SeatingStudent, Seat, SeatingConfig } from './types';
import SeatingGrid from './components/SeatingGrid';
import Controls from './components/Controls';
import StudentInput from './components/StudentInput';
import Roulette from './components/Roulette';
import { Shuffle, Printer, LayoutGrid, Loader2, Disc, Eye, EyeOff, Users, Lock } from 'lucide-react';

const App: React.FC = () => {
  const initialStudents: SeatingStudent[] = [
    { id: '10101', name: '(10101) 김철수' },
    { id: '10102', name: '(10102) 이영희' },
    { id: '10103', name: '(10103) 김민준' },
    { id: '10104', name: '(10104) 이서연' },
    { id: '10105', name: '(10105) 박지후' },
    { id: '10106', name: '(10106) 최하윤' },
    { id: '10107', name: '(10107) 정도윤' },
    { id: '10108', name: '(10108) 한서준' },
    { id: '10109', name: '(10109) 조수아' },
    { id: '10110', name: '(10110) 윤지민' },
    { id: '10111', name: '(10111) 장현우' },
    { id: '10112', name: '(10112) 임예린' },
    { id: '10113', name: '(10113) 오준호' },
    { id: '10114', name: '(10114) 신유진' },
    { id: '10115', name: '(10115) 배태윤' },
    { id: '10116', name: '(10116) 홍채원' },
    { id: '10117', name: '(10117) 강승민' },
    { id: '10118', name: '(10118) 문은지' },
    { id: '10119', name: '(10119) 서시우' },
    { id: '10120', name: '(10120) 백나연' },
    { id: '10121', name: '(10121) 유건우' },
    { id: '10122', name: '(10122) 안다은' },
    { id: '10123', name: '(10123) 최민서' },
    { id: '10124', name: '(10124) 김도현' },
    { id: '10125', name: '(10125) 이채원' },
  ];

  const [students, setStudents] = useState<SeatingStudent[]>(initialStudents);
  const [config, setConfig] = useState<SeatingConfig>({ rows: 5, cols: 6 });
  const [seatingPlan, setSeatingPlan] = useState<Seat[]>([]);
  const [isAllRevealed, setIsAllRevealed] = useState(false);
  const [isExcludeMode, setIsExcludeMode] = useState(false);
  const [isTeacherView, setIsTeacherView] = useState(false);
  const [isShuffling, setIsShuffling] = useState(false);
  const [title, setTitle] = useState("우리 반 자리 배치");
  const [showRoulette, setShowRoulette] = useState(false);
  const [isSecretMode, setIsSecretMode] = useState(false);
  const [selectedSecretStudent, setSelectedSecretStudent] = useState<SeatingStudent | null>(null);
  const logoClickCountRef = useRef(0);
  const logoClickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const totalSeats = config.rows * config.cols;
    const newPlan: Seat[] = Array.from({ length: totalSeats }, (_, i) => ({
      id: i,
      student: null,
      isRevealed: false,
      isExcluded: false,
      pinnedStudentId: null,
    }));
    setSeatingPlan(newPlan);
    setIsAllRevealed(false);
  }, [config]);

  const handleLogoClick = () => {
    logoClickCountRef.current += 1;
    if (logoClickTimerRef.current) clearTimeout(logoClickTimerRef.current);
    logoClickTimerRef.current = setTimeout(() => {
      logoClickCountRef.current = 0;
    }, 2000);
    if (logoClickCountRef.current >= 5) {
      logoClickCountRef.current = 0;
      if (logoClickTimerRef.current) clearTimeout(logoClickTimerRef.current);
      setIsSecretMode(prev => !prev);
      setSelectedSecretStudent(null);
    }
  };

  const handleShuffle = useCallback(() => {
    if (students.length === 0) {
      alert("학생 명단을 먼저 입력해주세요!");
      return;
    }

    const availableSeats = seatingPlan.filter(s => !s.isExcluded).length;
    if (students.length > availableSeats) {
      alert(`자리가 부족합니다!\n현재 학생 수: ${students.length}명\n사용 가능한 자리: ${availableSeats}석`);
      return;
    }

    setIsShuffling(true);
    setTimeout(() => {
      const studentMap = new Map(students.map(s => [s.id, s]));
      const pinnedStudentIds = new Set(
        seatingPlan
          .filter(s => !s.isExcluded && s.pinnedStudentId && studentMap.has(s.pinnedStudentId))
          .map(s => s.pinnedStudentId!)
      );
      const remainingStudents = [...students]
        .filter(s => !pinnedStudentIds.has(s.id))
        .sort(() => Math.random() - 0.5);
      let remainingIndex = 0;

      const newPlan: Seat[] = seatingPlan.map(seat => {
        if (seat.isExcluded) return { ...seat, student: null, isRevealed: false };
        if (seat.pinnedStudentId && studentMap.has(seat.pinnedStudentId)) {
          return { ...seat, student: studentMap.get(seat.pinnedStudentId)!, isRevealed: false };
        }
        const student = remainingStudents[remainingIndex] || null;
        remainingIndex++;
        return { ...seat, student, isRevealed: false };
      });

      setSeatingPlan(newPlan);
      setIsAllRevealed(false);
      setIsShuffling(false);
    }, 1200);
  }, [students, seatingPlan]);

  const handleSeatClick = (index: number) => {
    if (isExcludeMode) {
      setSeatingPlan(prev => prev.map((seat, i) =>
        i === index ? { ...seat, isExcluded: !seat.isExcluded, student: null } : seat
      ));
    } else if (isSecretMode) {
      if (seatingPlan[index]?.isExcluded) return;
      if (selectedSecretStudent) {
        setSeatingPlan(prev => prev.map((seat, i) => {
          if (i === index) {
            const newPin = seat.pinnedStudentId === selectedSecretStudent.id ? null : selectedSecretStudent.id;
            return { ...seat, pinnedStudentId: newPin };
          }
          if (seat.pinnedStudentId === selectedSecretStudent.id) return { ...seat, pinnedStudentId: null };
          return seat;
        }));
      } else {
        setSeatingPlan(prev => prev.map((seat, i) =>
          i === index ? { ...seat, pinnedStudentId: null } : seat
        ));
      }
    } else {
      setSeatingPlan(prev => {
        const newPlan = [...prev];
        if (newPlan[index].student) {
           newPlan[index] = { ...newPlan[index], isRevealed: !newPlan[index].isRevealed };
        }
        return newPlan;
      });
    }
  };

  const handleExportImage = async () => {
    if (!printRef.current) return;

    if (!isAllRevealed) {
      if (confirm("모든 이름을 공개한 상태로 이미지를 저장할까요?")) {
        setSeatingPlan(prev => prev.map(s => ({ ...s, isRevealed: true })));
        setIsAllRevealed(true);
      }
    }

    setTimeout(async () => {
      try {
        const target = printRef.current!;
        target.classList.add('capture-mode');

        // @ts-ignore
        const dataUrl = await window.htmlToImage.toPng(target, {
          backgroundColor: '#f8f5f2',
          pixelRatio: 3,
        });

        target.classList.remove('capture-mode');

        const link = document.createElement('a');
        link.download = `${title || '자리배치'}_${new Date().toLocaleDateString()}.png`;
        link.href = dataUrl;
        link.click();
      } catch (err) {
        console.error(err);
        alert('이미지 저장 중 오류가 발생했습니다.');
        if (printRef.current) printRef.current.classList.remove('capture-mode');
      }
    }, 200);
  };

  const handleRevealAll = () => {
    const nextState = !isAllRevealed;
    setSeatingPlan(prev => prev.map(s => ({ ...s, isRevealed: nextState })));
    setIsAllRevealed(nextState);
  };

  const Blackboard = ({ isBottom = false }: { isBottom?: boolean }) => (
    <div className={`w-full max-w-4xl h-10 sm:h-14 bg-[#0a2e1f] rounded-lg sm:rounded-xl relative flex items-center justify-center border-[4px] sm:border-[8px] border-[#4e342e] shadow-xl shrink-0 overflow-hidden ${isBottom ? 'mt-4 sm:mt-[25px] mb-2 sm:mb-4' : 'mt-2 sm:mt-4 mb-4 sm:mb-[25px]'}`}>
      <div className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex space-x-1 sm:space-x-2">
        <div className="w-4 h-1.5 sm:w-6 sm:h-2.5 bg-white/30 rounded-full"></div>
        <div className="w-6 h-1.5 sm:w-8 sm:h-2.5 bg-yellow-200/30 rounded-full"></div>
      </div>
      <div className="text-white font-black text-sm sm:text-xl tracking-[0.3em] sm:tracking-[0.5em] z-10 drop-shadow-lg uppercase">Blackboard</div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30"></div>
    </div>
  );

  return (
    <div className="flex flex-col overflow-x-hidden text-slate-800 font-sans animate-fade-in" style={{ minHeight: 'calc(100vh - 200px)' }}>
      <header className="no-print shrink-0 px-4 sm:px-8 py-3 sm:py-5 flex flex-col sm:flex-row items-center justify-between border-b bg-white rounded-t-2xl shadow-sm z-10 gap-3 sm:gap-0">
        <div className="flex items-center gap-3 sm:gap-5 self-start sm:self-center">
          <div onClick={handleLogoClick} className="p-1.5 sm:p-2.5 bg-indigo-600 rounded-lg sm:rounded-xl shadow-lg shadow-slate-200 cursor-pointer select-none shrink-0">
            <LayoutGrid className="text-white w-5 h-5 sm:w-7 sm:h-7" />
          </div>
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-2xl font-extrabold sm:font-black tracking-tight text-slate-900 leading-none" style={{ WebkitTextStroke: '0.5px' }}>자리배치 도우미</h1>
              {isSecretMode && (
                <span className="flex items-center gap-1 text-[10px] sm:text-xs font-bold text-amber-600 bg-amber-50 border border-amber-300 px-1.5 py-0.5 rounded-full">
                  <Lock className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> 시크릿
                </span>
              )}
            </div>
            <p className="text-[9px] sm:text-[11px] text-slate-400 font-bold uppercase tracking-widest">Premium Class Manager</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4 w-full sm:w-auto">
          <button onClick={() => setShowRoulette(true)} className="flex-1 sm:flex-none flex items-center justify-center px-3 sm:px-6 py-2 sm:py-3 bg-white text-amber-500 rounded-lg sm:rounded-xl hover:bg-amber-50 transition-all text-xs sm:text-sm font-medium sm:font-bold border border-slate-100 shadow-sm active:scale-95">
            <Disc className="w-4 h-4 sm:w-6 sm:h-6 mr-1.5 sm:mr-2" /> <span className="whitespace-nowrap">룰렛 추첨</span>
          </button>
          <button onClick={handleExportImage} className="flex-1 sm:flex-none flex items-center justify-center px-3 sm:px-6 py-2 sm:py-3 bg-white border border-slate-200 rounded-lg sm:rounded-xl hover:bg-slate-50 hover:text-indigo-600 transition-all text-xs sm:text-sm font-medium sm:font-bold shadow-sm active:scale-95">
            <Printer className="w-4 h-4 sm:w-6 sm:h-6 mr-1.5 sm:mr-2" /> <span className="whitespace-nowrap">이미지 저장</span>
          </button>
          <button onClick={handleShuffle} disabled={isShuffling} className="flex-1 sm:flex-none flex items-center justify-center px-3 sm:px-8 py-2 sm:py-3 bg-indigo-600 text-white rounded-lg sm:rounded-xl hover:bg-indigo-700 transition-all shadow-xl text-xs sm:text-sm font-medium sm:font-bold disabled:opacity-50 active:scale-95">
            {isShuffling ? <Loader2 className="w-4 h-4 sm:w-6 sm:h-6 mr-1.5 sm:mr-3 animate-spin" /> : <Shuffle className="w-4 h-4 sm:w-6 sm:h-6 mr-1.5 sm:mr-3" />}
            <span className="whitespace-nowrap">배치 시작</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row p-3 sm:p-6 gap-4 sm:gap-6">
        <aside className="no-print w-full lg:w-80 flex flex-col shrink-0 gap-4 sm:gap-6">
          <section className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4 shadow-sm">
            <h2 className="text-[12px] sm:text-[14px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Settings</h2>
            <Controls config={config} setConfig={setConfig} title={title} setTitle={setTitle} />

            <div className="space-y-4 pt-4 border-t border-slate-100">
              <div className="space-y-2">
                <label className="hidden sm:block text-[12px] font-black text-slate-300 uppercase tracking-widest">Operation Mode</label>
                <div className="grid grid-cols-2 bg-slate-50 p-1 rounded-lg sm:rounded-xl border border-slate-200">
                  <button onClick={() => setIsExcludeMode(false)} className={`flex items-center justify-center py-2 sm:py-2.5 rounded-lg text-[12px] sm:text-[14px] font-bold transition-all ${!isExcludeMode ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-slate-100' : 'text-slate-400'}`}>
                    배치 모드
                  </button>
                  <button onClick={() => setIsExcludeMode(true)} className={`flex items-center justify-center py-2 sm:py-2.5 rounded-lg text-[12px] sm:text-[14px] font-bold transition-all ${isExcludeMode ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400'}`}>
                    제외 모드
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="hidden sm:block text-[12px] font-black text-slate-300 uppercase tracking-widest">View Option</label>
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                  <button
                    onClick={() => setIsTeacherView(!isTeacherView)}
                    className="flex items-center justify-center sm:justify-between px-3 sm:px-4 py-2 sm:py-3 bg-white border border-slate-200 rounded-lg sm:rounded-xl text-[12px] sm:text-[14px] font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm group"
                  >
                    <div className="flex items-center">
                      <Users className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-slate-300 group-hover:text-indigo-600" />
                      {isTeacherView ? "교사 시점" : "학생 시점"}
                    </div>
                    <span className="hidden sm:inline text-[10px] bg-slate-100 px-1.5 py-0.5 rounded-full text-slate-400 font-black tracking-tighter">{isTeacherView ? "REAR" : "FRONT"}</span>
                  </button>

                  <button
                    onClick={handleRevealAll}
                    className="flex items-center justify-center sm:justify-start px-3 sm:px-4 py-2 sm:py-3 bg-slate-50 border border-slate-200 rounded-lg sm:rounded-xl text-[12px] sm:text-[14px] font-bold text-slate-700 hover:bg-slate-100 transition-all shadow-sm group"
                  >
                    {isAllRevealed ? (
                      <><EyeOff className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-slate-400" /> 전체 가리기</>
                    ) : (
                      <><Eye className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-indigo-600" /> 결과 공개</>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {isSecretMode && (
            <section className="bg-amber-50 rounded-xl sm:rounded-2xl border border-amber-200 p-4 sm:p-5 shadow-sm">
              <h2 className="text-[12px] sm:text-[14px] font-black text-amber-600 uppercase tracking-[0.2em] mb-3 flex items-center gap-1.5">
                <Lock className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Secret Pin Mode
              </h2>
              <p className="text-[10px] sm:text-[11px] text-amber-700 mb-2">학생 선택 후 자리 클릭 → 핀 고정</p>
              <div className="space-y-1 max-h-44 overflow-y-auto">
                {students.map(student => {
                  const isPinned = seatingPlan.some(s => s.pinnedStudentId === student.id);
                  return (
                    <button
                      key={student.id}
                      onClick={() => setSelectedSecretStudent(prev => prev?.id === student.id ? null : student)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-[11px] sm:text-[12px] font-medium transition-all flex items-center justify-between ${
                        selectedSecretStudent?.id === student.id
                          ? 'bg-amber-500 text-white'
                          : 'bg-white text-slate-600 hover:bg-amber-100 border border-amber-100'
                      }`}
                    >
                      <span>{student.name}</span>
                      {isPinned && <Lock className="w-2.5 h-2.5 shrink-0 opacity-60" />}
                    </button>
                  );
                })}
              </div>
              {selectedSecretStudent && (
                <p className="mt-2 text-[10px] text-amber-700 font-bold">✓ {selectedSecretStudent.name} 선택됨</p>
              )}
            </section>
          )}

          <section className="bg-white rounded-xl sm:rounded-2xl flex-1 flex flex-col min-h-0 border border-slate-200 p-4 sm:p-5 shadow-sm">
            <h2 className="hidden sm:block text-[14px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Student List</h2>
            <StudentInput
              students={students}
              setStudents={setStudents}
              onRevealAll={handleRevealAll}
              onShuffle={handleShuffle}
            />
          </section>
        </aside>

        <div className="flex-1 flex flex-col min-h-[500px] lg:min-h-0 overflow-hidden rounded-xl sm:rounded-2xl bg-[#f8f5f2] shadow-xl shadow-slate-200/50 border border-slate-200">
          <div className="flex-1 overflow-auto lg:overflow-hidden p-4 sm:p-8 flex flex-col items-center justify-center">
            <div ref={printRef} className="w-full h-full flex flex-col items-center justify-center bg-[#f8f5f2] rounded-xl py-4">
              <h2 className="text-xl sm:text-[2.2rem] font-black text-slate-900 mb-3 sm:mb-[15px] shrink-0 tracking-tight text-center px-4" style={{ fontFamily: "'Noto Sans KR', sans-serif", fontWeight: 900 }}>{title}</h2>

              {!isTeacherView && <Blackboard />}

              <div className="flex-1 w-full flex items-center justify-center min-h-0 px-2 sm:px-4 py-2">
                <SeatingGrid
                  config={config}
                  seatingPlan={seatingPlan}
                  onSeatClick={handleSeatClick}
                  isExcludeMode={isExcludeMode}
                  isTeacherView={isTeacherView}
                  isShuffling={isShuffling}
                  isSecretMode={isSecretMode}
                />
              </div>

              {isTeacherView && <Blackboard isBottom={true} />}

              <div className="h-4 sm:h-6 w-full" />
            </div>
          </div>
        </div>
      </main>

      {showRoulette && <Roulette onClose={() => setShowRoulette(false)} students={students} />}
    </div>
  );
};

export default App;

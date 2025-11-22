import React, { useState, useEffect, useCallback, useContext, createContext } from 'react';
import { Calculator, TrendingUp, PieChart, Calendar, DollarSign, Percent, Clock, ChevronDown, RotateCcw, AlertCircle, Moon, Sun } from 'lucide-react';

// --- Theme Context ---
const ThemeContext = createContext({
  isDark: false,
  toggleTheme: () => {}
});

const useTheme = () => useContext(ThemeContext);

// --- Utility Components ---

const Card = ({ children, className = "" }) => {
  const { isDark } = useTheme();
  return (
    <div className={`rounded-2xl shadow-lg overflow-hidden transition-colors duration-300 ${
      isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 border'
    } ${className}`}>
      {children}
    </div>
  );
};

const InputGroup = ({ label, value, onChange, type = "number", icon: Icon, suffix, placeholder, disabled = false }) => {
  const { isDark } = useTheme();
  return (
    <div className={`mb-4 transition-opacity ${disabled ? 'opacity-50' : 'opacity-100'}`}>
      <label className={`block text-sm font-medium mb-1.5 ml-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{label}</label>
      <div className="relative">
        {Icon && (
          <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            <Icon size={18} />
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={`block w-full rounded-xl py-3 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm transition-colors ${
            Icon ? 'pl-10' : 'pl-4'
          } ${suffix ? 'pr-12' : 'pr-4'} ${
            isDark 
              ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400' 
              : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
          } disabled:cursor-not-allowed border`}
          placeholder={placeholder}
        />
        {suffix && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className={`text-sm font-medium ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{suffix}</span>
          </div>
        )}
      </div>
    </div>
  );
};

const SelectGroup = ({ label, value, onChange, options }) => {
  const { isDark } = useTheme();
  return (
    <div className="mb-4">
      <label className={`block text-sm font-medium mb-1.5 ml-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`block w-full rounded-xl py-3 pl-4 pr-10 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm appearance-none border transition-colors ${
            isDark 
              ? 'bg-slate-700 border-slate-600 text-white' 
              : 'bg-slate-50 border-slate-200 text-slate-700'
          }`}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className={isDark ? 'bg-slate-800' : ''}>{opt.label}</option>
          ))}
        </select>
        <div className={`absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          <ChevronDown size={16} />
        </div>
      </div>
    </div>
  );
};

const ResultRow = ({ label, value, highlight = false }) => {
  const { isDark } = useTheme();
  return (
    <div className={`flex justify-between items-center py-3 border-b last:border-0 ${
      isDark ? 'border-slate-700' : 'border-slate-100'
    } ${highlight ? (isDark ? 'bg-indigo-900/30 -mx-4 px-4' : 'bg-indigo-50 -mx-4 px-4') : ''}`}>
      <span className={`text-sm ${
        highlight 
          ? (isDark ? 'font-bold text-indigo-300' : 'font-bold text-indigo-900') 
          : (isDark ? 'text-slate-400' : 'text-slate-500')
      }`}>{label}</span>
      <span className={`font-mono font-medium ${
        highlight 
          ? (isDark ? 'text-lg text-indigo-400' : 'text-lg text-indigo-600') 
          : (isDark ? 'text-slate-200' : 'text-slate-900')
      }`}>
        {value}
      </span>
    </div>
  );
};

const TabButton = ({ active, onClick, icon: Icon, label }) => {
  const { isDark } = useTheme();
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-all duration-200 border-b-2 ${
        active 
          ? (isDark ? 'border-indigo-400 text-indigo-400 bg-indigo-900/20' : 'border-indigo-600 text-indigo-600 bg-indigo-50/50')
          : (isDark ? 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-700' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50')
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  );
};

const ModeSelector = ({ options, current, onChange }) => {
  const { isDark } = useTheme();
  return (
    <div className={`p-1 rounded-xl flex mb-6 overflow-x-auto ${isDark ? 'bg-slate-700' : 'bg-slate-100'}`}>
      {options.map(m => (
        <button
          key={m.value}
          onClick={() => onChange(m.value)}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold tracking-wide transition-all whitespace-nowrap ${
            current === m.value 
              ? (isDark ? 'bg-slate-600 text-indigo-300 shadow-sm' : 'bg-white text-indigo-600 shadow-sm') 
              : (isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-700')
          }`}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
};

// --- New Component: Amortization Modal ---

const AmortizationModal = ({ isOpen, onClose, data }) => {
  const { isDark } = useTheme();
  
  if (!isOpen || !data) return null;

  const { principal, rate, tenure, emi } = data;

  // Generate Schedule Logic
  const schedule = [];
  let balance = parseFloat(principal);
  const r = parseFloat(rate) / 12 / 100;
  const n = parseFloat(tenure); // months
  
  let currentYearInterest = 0;
  let currentYearPrincipal = 0;
  let yearlyData = [];

  for (let i = 1; i <= n; i++) {
    const interest = balance * r;
    const principalComponent = emi - interest;
    balance -= principalComponent;
    
    // Accumulate for yearly view
    currentYearInterest += interest;
    currentYearPrincipal += principalComponent;

    // End of year or end of loan
    if (i % 12 === 0 || i === n) {
      yearlyData.push({
        year: Math.ceil(i / 12),
        interest: currentYearInterest,
        principal: currentYearPrincipal,
        balance: balance < 0 ? 0 : balance
      });
      currentYearInterest = 0;
      currentYearPrincipal = 0;
    }
  }

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { 
    style: 'currency', 
    currency: 'INR', 
    maximumFractionDigits: 0 
  }).format(val);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div 
        className={`w-full max-w-lg max-h-[80vh] flex flex-col rounded-2xl shadow-2xl overflow-hidden ${
          isDark ? 'bg-slate-900 border border-slate-700' : 'bg-white'
        }`}
      >
        {/* Header */}
        <div className={`p-4 border-b flex justify-between items-center ${isDark ? 'border-slate-800 bg-slate-800/50' : 'border-slate-100 bg-slate-50'}`}>
          <div>
            <h3 className={`font-bold text-lg ${isDark ? 'text-white' : 'text-slate-800'}`}>Amortization Schedule</h3>
            <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Yearly Breakdown</p>
          </div>
          <button onClick={onClose} className={`p-2 rounded-full transition-colors ${isDark ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}>
            <ChevronDown className="rotate-180" size={20} />
          </button>
        </div>

        {/* Scrollable Table */}
        <div className="overflow-y-auto flex-1 p-0">
          <table className="w-full text-sm text-right">
            <thead className={`sticky top-0 z-10 text-xs uppercase font-semibold ${
              isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'
            }`}>
              <tr>
                <th className="py-3 px-4 text-left">Year</th>
                <th className="py-3 px-4">Principal</th>
                <th className="py-3 px-4">Interest</th>
                <th className="py-3 px-4">Balance</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isDark ? 'divide-slate-800 text-slate-300' : 'divide-slate-100 text-slate-600'}`}>
              {yearlyData.map((row) => (
                <tr key={row.year} className={`transition-colors ${isDark ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'}`}>
                  <td className={`py-3 px-4 text-left font-medium ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>
                    Year {row.year}
                  </td>
                  <td className="py-3 px-4">{formatCurrency(row.principal)}</td>
                  <td className="py-3 px-4">{formatCurrency(row.interest)}</td>
                  <td className={`py-3 px-4 font-mono ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                    {formatCurrency(row.balance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className={`p-4 border-t text-center ${isDark ? 'border-slate-800 bg-slate-800/30' : 'border-slate-100 bg-slate-50'}`}>
          <button 
            onClick={onClose}
            className={`w-full py-3 rounded-xl font-semibold transition-transform active:scale-95 ${
              isDark ? 'bg-indigo-600 text-white hover:bg-indigo-500' : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            Close Schedule
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Calculator Engines ---

// 1. Loan Calculator Logic (Updated with Modal)
const LoanCalculator = () => {
  const { isDark } = useTheme();
  const [mode, setMode] = useState('EMI');
  const [amount, setAmount] = useState('1000000');
  const [rate, setRate] = useState('10.5');
  const [tenure, setTenure] = useState('120'); // months
  const [emi, setEmi] = useState('');
  const [result, setResult] = useState(null);
  const [showSchedule, setShowSchedule] = useState(false);

  const calculate = useCallback(() => {
    const P = parseFloat(amount);
    const R_annual = parseFloat(rate);
    const R = R_annual / 12 / 100;
    const N = parseFloat(tenure);
    const E = parseFloat(emi);

    let res = {};

    if (mode === 'EMI') {
      if (!P || !R_annual || !N) return;
      const emiVal = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
      const totalPay = emiVal * N;
      res = { main: emiVal, total: totalPay, interest: totalPay - P, label: 'Monthly EMI' };
    } 
    else if (mode === 'AMOUNT') {
      if (!E || !R_annual || !N) return;
      const pVal = (E * (Math.pow(1 + R, N) - 1)) / (R * Math.pow(1 + R, N));
      const totalPay = E * N;
      res = { main: pVal, total: totalPay, interest: totalPay - pVal, label: 'Loan Amount' };
    }
    else if (mode === 'TENURE') {
      if (!P || !R_annual || !E) return;
      const numerator = E;
      const denominator = E - P * R;
      if (denominator <= 0) { setResult({ error: "EMI too low" }); return; }
      const nVal = Math.log(numerator / denominator) / Math.log(1 + R);
      const totalPay = E * nVal;
      res = { main: nVal, total: totalPay, interest: totalPay - P, label: 'Tenure (Months)', subLabel: `${(nVal/12).toFixed(1)} Years` };
    }
    else if (mode === 'ROI') {
      if (!P || !N || !E) return;
      if (E * N <= P) { setResult({ error: "Total < Principal" }); return; }
      // Binary search
      let low = 0, high = 100, rGuess = 0;
      for (let i = 0; i < 60; i++) {
        let mid = (low + high) / 2;
        let mR = mid / 12 / 100;
        let calcEmi = (P * mR * Math.pow(1 + mR, N)) / (Math.pow(1 + mR, N) - 1);
        if (calcEmi > E) high = mid; else low = mid;
        rGuess = mid;
      }
      const totalPay = E * N;
      res = { main: rGuess, total: totalPay, interest: totalPay - P, label: 'Interest Rate', isPercent: true };
    }
    setResult(res);
  }, [mode, amount, rate, tenure, emi]);

  useEffect(() => { const t = setTimeout(calculate, 50); return () => clearTimeout(t); }, [calculate]);

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  const getScheduleData = () => {
    if (!result || result.error) return null;
    let P = parseFloat(amount);
    let R = parseFloat(rate);
    let N = parseFloat(tenure);
    let E = parseFloat(emi);
    if (mode === 'AMOUNT') P = result.main;
    if (mode === 'TENURE') N = result.main;
    if (mode === 'ROI') R = result.main;
    if (mode === 'EMI') E = result.main;
    return { principal: P, rate: R, tenure: N, emi: E };
  };

  return (
    <div className="p-4 relative">
      <ModeSelector 
        current={mode} 
        onChange={setMode} 
        options={[
          {label: 'EMI', value: 'EMI'},
          {label: 'LOAN AMT', value: 'AMOUNT'},
          {label: 'TENURE', value: 'TENURE'},
          {label: 'ROI', value: 'ROI'}
        ]} 
      />

      <div className="space-y-2">
        {mode !== 'AMOUNT' && <InputGroup label="Loan Amount (₹)" value={amount} onChange={setAmount} icon={DollarSign} />}
        {mode !== 'ROI' && <InputGroup label="Interest Rate (%)" value={rate} onChange={setRate} icon={Percent} />}
        {mode !== 'TENURE' && <InputGroup label="Tenure (Months)" value={tenure} onChange={setTenure} icon={Clock} />}
        {mode !== 'EMI' && <InputGroup label="EMI Amount (₹)" value={emi} onChange={setEmi} icon={Calendar} />}
      </div>

      {result && !result.error && (
        <div className={`mt-6 rounded-xl p-5 border animate-fade-in ${isDark ? 'bg-indigo-900/20 border-indigo-800' : 'bg-indigo-50 border-indigo-100'}`}>
          <div className="text-center mb-4">
            <p className={`text-sm font-medium uppercase tracking-wider mb-1 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>{result.label}</p>
            <p className={`text-3xl font-bold ${isDark ? 'text-indigo-200' : 'text-indigo-900'}`}>
              {result.isPercent ? `${result.main.toFixed(2)}%` : (mode === 'TENURE' ? Math.ceil(result.main) : formatCurrency(result.main))}
            </p>
            {result.subLabel && <p className={`text-xs mt-1 ${isDark ? 'text-indigo-400' : 'text-indigo-500'}`}>{result.subLabel}</p>}
          </div>
          <div className={`rounded-lg px-4 py-2 shadow-sm ${isDark ? 'bg-slate-800' : 'bg-white'}`}>
            <ResultRow label="Total Payment" value={formatCurrency(result.total)} />
            <ResultRow label="Total Interest" value={formatCurrency(result.interest)} />
            {(mode === 'AMOUNT' || mode === 'TENURE') && <ResultRow label="Principal" value={formatCurrency(mode === 'AMOUNT' ? result.main : parseFloat(amount))} />}
          </div>

          <button 
            onClick={() => setShowSchedule(true)}
            className={`mt-4 w-full py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
              isDark 
                ? 'bg-indigo-600 text-white hover:bg-indigo-500' 
                : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
            }`}
          >
            <Calendar size={16} />
            View Amortization Schedule
          </button>
        </div>
      )}
      {result?.error && <div className={`mt-6 p-4 rounded-xl text-center text-sm font-medium ${isDark ? 'bg-red-900/20 text-red-400' : 'bg-red-50 text-red-600'}`}>{result.error}</div>}

      <AmortizationModal 
        isOpen={showSchedule} 
        onClose={() => setShowSchedule(false)} 
        data={getScheduleData()} 
      />
    </div>
  );
};

// 2. FD Calculator Logic
const FDCalculator = () => {
  const { isDark } = useTheme();
  const [mode, setMode] = useState('MATURITY'); 
  const [principal, setPrincipal] = useState('100000');
  const [rate, setRate] = useState('7.5');
  const [period, setPeriod] = useState('1');
  const [periodType, setPeriodType] = useState('years');
  const [payoutType, setPayoutType] = useState('cumulative'); 
  const [targetValue, setTargetValue] = useState('');
  const [result, setResult] = useState(null);

  const calculate = useCallback(() => {
    const P = parseFloat(principal);
    const R = parseFloat(rate);
    const T_Raw = parseFloat(period);
    const Target = parseFloat(targetValue);
    
    let T_Years = T_Raw;
    if (periodType === 'months') T_Years /= 12;
    if (periodType === 'days') T_Years /= 365;

    const isCumulative = payoutType === 'cumulative';
    let res = {};

    const getMaturity = (p, r, t) => {
      if (isCumulative) {
        return p * Math.pow(1 + (r/100)/4, 4 * t);
      } else {
        return p + (p * r * t / 100);
      }
    };

    if (mode === 'MATURITY') {
      if (!P || !R || !T_Years) return;
      const mat = getMaturity(P, R, T_Years);
      res = { main: mat, interest: mat - P, label: isCumulative ? 'Maturity Amount' : 'Total Return' };
    }
    else if (mode === 'PRINCIPAL') {
      if (!Target || !R || !T_Years) return;
      let pVal = 0;
      if (isCumulative) {
        pVal = Target / Math.pow(1 + (R/100)/4, 4 * T_Years);
      } else {
        pVal = Target / (1 + (R * T_Years / 100));
      }
      res = { main: pVal, interest: Target - pVal, label: 'Principal Required' };
    }
    else if (mode === 'RATE') {
      if (!P || !Target || !T_Years) return;
      if (Target <= P) { setResult({ error: "Maturity must be > Principal" }); return; }
      let rVal = 0;
      if (isCumulative) {
        rVal = 400 * (Math.pow(Target / P, 1 / (4 * T_Years)) - 1);
      } else {
        rVal = (100 * (Target / P - 1)) / T_Years;
      }
      res = { main: rVal, interest: Target - P, label: 'Required Rate', isPercent: true };
    }
    else if (mode === 'TENURE') {
      if (!P || !Target || !R) return;
      if (Target <= P) { setResult({ error: "Maturity must be > Principal" }); return; }
      let tVal = 0; 
      if (isCumulative) {
        tVal = Math.log(Target / P) / (4 * Math.log(1 + (R/100)/4));
      } else {
        tVal = (100 * (Target / P - 1)) / R;
      }
      let displayVal = tVal;
      if (periodType === 'months') displayVal = tVal * 12;
      if (periodType === 'days') displayVal = tVal * 365;
      res = { 
        main: displayVal, 
        interest: Target - P, 
        label: `Tenure (${periodType.charAt(0).toUpperCase() + periodType.slice(1)})`,
        subLabel: periodType !== 'years' ? `${tVal.toFixed(2)} Years` : ''
      };
    }
    setResult(res);
  }, [mode, principal, rate, period, periodType, payoutType, targetValue]);

  useEffect(() => { const t = setTimeout(calculate, 50); return () => clearTimeout(t); }, [calculate]);
  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="p-4">
      <ModeSelector 
        current={mode} 
        onChange={setMode} 
        options={[
          {label: 'MATURITY', value: 'MATURITY'},
          {label: 'PRINCIPAL', value: 'PRINCIPAL'},
          {label: 'RATE', value: 'RATE'},
          {label: 'TENURE', value: 'TENURE'}
        ]} 
      />

      <div className="space-y-2">
        {mode !== 'PRINCIPAL' && <InputGroup label="Investment Amount (₹)" value={principal} onChange={setPrincipal} icon={DollarSign} />}
        {mode !== 'MATURITY' && <InputGroup label="Maturity / Total Value (₹)" value={targetValue} onChange={setTargetValue} icon={TrendingUp} />}
        {mode !== 'RATE' && <InputGroup label="Interest Rate (%)" value={rate} onChange={setRate} icon={Percent} />}
        
        {mode !== 'TENURE' && (
          <div className="flex gap-2 mb-4">
            <div className="w-2/3">
              <InputGroup label="Period" value={period} onChange={setPeriod} icon={Clock} />
            </div>
            <div className="w-1/3">
              <SelectGroup label="Unit" value={periodType} onChange={setPeriodType} options={[{label:'Years', value:'years'}, {label:'Months', value:'months'}, {label:'Days', value:'days'}]} />
            </div>
          </div>
        )}

        {mode === 'TENURE' && (
           <SelectGroup label="Calculate Result In" value={periodType} onChange={setPeriodType} options={[{label:'Years', value:'years'}, {label:'Months', value:'months'}, {label:'Days', value:'days'}]} />
        )}

        <SelectGroup label="Scheme Type" value={payoutType} onChange={setPayoutType} options={[{label:'Cumulative (Compounded)', value:'cumulative'}, {label:'Standard / Payout (Simple Interest)', value:'simple'}]} />
      </div>

      {result && !result.error && (
        <div className={`mt-6 rounded-xl p-5 border animate-fade-in ${isDark ? 'bg-emerald-900/20 border-emerald-800' : 'bg-emerald-50 border-emerald-100'}`}>
          <div className="text-center mb-4">
            <p className={`text-sm font-medium uppercase tracking-wider mb-1 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>{result.label}</p>
            <p className={`text-3xl font-bold ${isDark ? 'text-emerald-200' : 'text-emerald-900'}`}>
               {result.isPercent ? `${result.main.toFixed(2)}%` : (mode === 'TENURE' ? Math.ceil(result.main) : formatCurrency(result.main))}
            </p>
            {result.subLabel && <p className={`text-xs mt-1 ${isDark ? 'text-emerald-400' : 'text-emerald-500'}`}>{result.subLabel}</p>}
          </div>
          <div className={`rounded-lg px-4 py-2 shadow-sm ${isDark ? 'bg-slate-800' : 'bg-white'}`}>
            {mode !== 'MATURITY' && <ResultRow label="Maturity Value" value={formatCurrency(mode === 'MATURITY' ? result.main : parseFloat(targetValue))} />}
            {mode !== 'PRINCIPAL' && <ResultRow label="Principal Amount" value={formatCurrency(mode === 'PRINCIPAL' ? result.main : parseFloat(principal))} />}
            <ResultRow label="Total Interest" value={formatCurrency(result.interest)} highlight />
          </div>
        </div>
      )}
       {result?.error && <div className={`mt-6 p-4 rounded-xl text-center text-sm font-medium ${isDark ? 'bg-red-900/20 text-red-400' : 'bg-red-50 text-red-600'}`}>{result.error}</div>}
    </div>
  );
};

// 3. RD Calculator Logic
const RDCalculator = () => {
  const { isDark } = useTheme();
  const [mode, setMode] = useState('MATURITY'); 
  const [monthlyInv, setMonthlyInv] = useState('5000');
  const [rate, setRate] = useState('7.0');
  const [months, setMonths] = useState('12');
  const [maturity, setMaturity] = useState('');
  const [result, setResult] = useState(null);
  
  const calculate = useCallback(() => {
    const P = parseFloat(monthlyInv);
    const R = parseFloat(rate);
    const N = parseFloat(months);
    const M = parseFloat(maturity);

    let res = {};

    if (mode === 'MATURITY') {
      if (!P || !R || !N) return;
      const interest = (P * N * (N + 1) * R) / 2400;
      const mat = (P * N) + interest;
      res = { main: mat, total: P*N, interest: interest, label: 'Maturity Value' };
    }
    else if (mode === 'AMOUNT') {
      if (!M || !R || !N) return;
      const factor = N + (N * (N + 1) * R) / 2400;
      const pVal = M / factor;
      res = { main: pVal, total: pVal*N, interest: M - pVal*N, label: 'Monthly Investment' };
    }
    else if (mode === 'RATE') {
      if (!P || !N || !M) return;
      const interest = M - (P * N);
      if (interest <= 0) { setResult({error: "Maturity must be > Total Deposit"}); return; }
      const rVal = (interest * 2400) / (P * N * (N + 1));
      res = { main: rVal, total: P*N, interest: interest, label: 'Required Rate', isPercent: true };
    }
    else if (mode === 'TENURE') {
      if (!P || !R || !M) return;
      if (M <= P) { setResult({error: "Maturity too low"}); return; }
      const a = P * R;
      const b = (P * R) + (2400 * P);
      const c = -2400 * M;
      const discrim = Math.pow(b, 2) - (4 * a * c);
      if (discrim < 0) { setResult({error: "No solution found"}); return; }
      const nVal = (-b + Math.sqrt(discrim)) / (2 * a);
      const totalPay = P * nVal;
      res = { main: nVal, total: totalPay, interest: M - totalPay, label: 'Tenure (Months)', subLabel: `${(nVal/12).toFixed(1)} Years` };
    }
    setResult(res);
  }, [mode, monthlyInv, rate, months, maturity]);

  useEffect(() => { const t = setTimeout(calculate, 50); return () => clearTimeout(t); }, [calculate]);
  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="p-4">
      <ModeSelector 
        current={mode} 
        onChange={setMode} 
        options={[
          {label: 'MATURITY', value: 'MATURITY'},
          {label: 'MNTHLY AMT', value: 'AMOUNT'},
          {label: 'RATE', value: 'RATE'},
          {label: 'TENURE', value: 'TENURE'}
        ]} 
      />

      <div className="space-y-2">
        {mode !== 'AMOUNT' && <InputGroup label="Monthly Investment (₹)" value={monthlyInv} onChange={setMonthlyInv} icon={DollarSign} />}
        {mode !== 'MATURITY' && <InputGroup label="Maturity Value (₹)" value={maturity} onChange={setMaturity} icon={TrendingUp} />}
        {mode !== 'RATE' && <InputGroup label="Interest Rate (%)" value={rate} onChange={setRate} icon={Percent} />}
        {mode !== 'TENURE' && <InputGroup label="Duration (Months)" value={months} onChange={setMonths} icon={Clock} />}
      </div>
      
      {mode !== 'TENURE' && (
        <div className="flex justify-end mb-2">
          <button 
            className={`text-xs font-medium px-2 py-1 rounded ${isDark ? 'bg-indigo-900/40 text-indigo-300 hover:bg-indigo-900/60' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'}`}
            onClick={() => setMonths((prev) => (parseFloat(prev || 0) + 12).toString())}
          >
            + 1 Year
          </button>
        </div>
      )}

      {result && !result.error && (
        <div className={`mt-6 rounded-xl p-5 border animate-fade-in ${isDark ? 'bg-blue-900/20 border-blue-800' : 'bg-blue-50 border-blue-100'}`}>
           <div className="text-center mb-4">
            <p className={`text-sm font-medium uppercase tracking-wider mb-1 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{result.label}</p>
            <p className={`text-3xl font-bold ${isDark ? 'text-blue-200' : 'text-blue-900'}`}>
              {result.isPercent ? `${result.main.toFixed(2)}%` : (mode === 'TENURE' ? Math.ceil(result.main) : formatCurrency(result.main))}
            </p>
            {result.subLabel && <p className={`text-xs mt-1 ${isDark ? 'text-blue-400' : 'text-blue-500'}`}>{result.subLabel}</p>}
          </div>
          <div className={`rounded-lg px-4 py-2 shadow-sm ${isDark ? 'bg-slate-800' : 'bg-white'}`}>
            <ResultRow label="Total Investment" value={formatCurrency(result.total)} />
            <ResultRow label="Interest Earned" value={formatCurrency(result.interest)} highlight />
             {mode !== 'MATURITY' && <ResultRow label="Maturity Value" value={formatCurrency(mode === 'MATURITY' ? result.main : parseFloat(maturity))} />}
          </div>
        </div>
      )}
       {result?.error && <div className={`mt-6 p-4 rounded-xl text-center text-sm font-medium ${isDark ? 'bg-red-900/20 text-red-400' : 'bg-red-50 text-red-600'}`}>{result.error}</div>}
      
      <div className={`mt-4 p-3 border rounded-lg text-xs flex gap-2 items-start ${isDark ? 'bg-yellow-900/20 border-yellow-800 text-yellow-200' : 'bg-yellow-50 border-yellow-100 text-yellow-700'}`}>
        <div className="mt-0.5 flex-shrink-0"><AlertCircle size={14}/></div>
        <p>Calculated using Simple Interest formula (No Compounding), as per common RD estimation practices.</p>
      </div>
    </div>
  );
};

// --- App & Theme Container ---

const AppContent = () => {
  const { isDark, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('loan');

  return (
    <div className={`min-h-screen font-sans pb-10 md:py-10 transition-colors duration-300 ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-800'}`}>
      <div className="max-w-md mx-auto">
        
        {/* Header */}
        <div className={`p-6 pb-12 md:rounded-t-3xl shadow-xl transition-all flex justify-between items-start ${isDark ? 'bg-indigo-950' : 'bg-indigo-600'}`}>
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2 text-white">
              <Calculator className="text-indigo-200" /> FinCalc
            </h1>
            <p className="text-indigo-200 text-sm mt-1">Smart Financial Toolkit</p>
          </div>
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Main Content Card */}
        <div className="-mt-6 px-4">
          <Card className="min-h-[550px]">
            {/* Navigation Tabs */}
            <div className={`flex border-b ${isDark ? 'border-slate-700' : 'border-slate-100'}`}>
              <TabButton 
                active={activeTab === 'loan'} 
                onClick={() => setActiveTab('loan')} 
                icon={PieChart} 
                label="Loan" 
              />
              <TabButton 
                active={activeTab === 'fd'} 
                onClick={() => setActiveTab('fd')} 
                icon={DollarSign} 
                label="FD" 
              />
              <TabButton 
                active={activeTab === 'rd'} 
                onClick={() => setActiveTab('rd')} 
                icon={RotateCcw} 
                label="RD" 
              />
            </div>

            {/* Tab Content */}
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              {activeTab === 'loan' && <LoanCalculator />}
              {activeTab === 'fd' && <FDCalculator />}
              {activeTab === 'rd' && <RDCalculator />}
            </div>
          </Card>
        </div>

        {/* Footer / Features List */}
        <div className="mt-8 px-6 grid grid-cols-2 gap-4">
          <div className={`p-3 rounded-xl shadow-sm border flex items-center gap-3 transition-colors ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
             <div className={`p-2 rounded-full flex-shrink-0 ${isDark ? 'bg-orange-900/30 text-orange-400' : 'bg-orange-100 text-orange-600'}`}><Calendar size={16}/></div>
             <div className={`text-xs leading-tight ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Reverse<br/><span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>Solver</span></div>
          </div>
          <div className={`p-3 rounded-xl shadow-sm border flex items-center gap-3 transition-colors ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
             <div className={`p-2 rounded-full flex-shrink-0 ${isDark ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-600'}`}><TrendingUp size={16}/></div>
             <div className={`text-xs leading-tight ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Smart<br/><span className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>Estimates</span></div>
          </div>
        </div>
        
        <div className={`text-center mt-6 text-xs ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
          FinCalc v2.2 • Dark Mode Enabled
        </div>

      </div>
    </div>
  );
};

const App = () => {
  const [isDark, setIsDark] = useState(false);
  const toggleTheme = () => setIsDark(!isDark);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <AppContent />
    </ThemeContext.Provider>
  );
};

export default App;
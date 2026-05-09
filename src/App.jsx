import React, { useState, useEffect } from "react";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import Header from "./components/Header";


const COLORS = ["#22c55e", "#ef4444"];

const attacks = [
  { q: "Multiple SSH login failures detected.", sev: "Critical", ans: "Use Fail2Ban", exp: "Brute force attack. Fail2Ban blocks repeated login attempts.", opts: ["Use Fail2Ban", "Use DDoS protection", "Restart", "Share creds"] },
  { q: "Website flooded with traffic.", sev: "Critical", ans: "Use DDoS protection", exp: "DDoS attack. Protection filters malicious traffic.", opts: ["Install antivirus", "Fail2Ban", "Shutdown DB", "Use DDoS protection"] },
  { q: "User installed fake software.", sev: "Medium", ans: "Install antivirus", exp: "Trojan infection. Antivirus removes malicious files.", opts: ["Ignore", "Install antivirus", "Open more files", "Disable firewall"] },
  { q: "Sensitive data over HTTP.", sev: "Medium", ans: "Use HTTPS", exp: "Data is unencrypted. HTTPS secures communication.", opts: ["Use firewall", "Use HTTPS", "Enable MFA", "Strong passwords"] },
  { q: "Database port exposed.", sev: "Critical", ans: "Use firewall", exp: "Open port risk. Firewall blocks unauthorized access.", opts: ["Ignore", "Use firewall", "Open ports", "Share access"] },
  { q: "Phishing email detected.", sev: "Medium", ans: "Enable MFA", exp: "Phishing steals credentials. MFA adds protection.", opts: ["Disconnect network", "Enable MFA", "Share password", "Use SIEM"] },
  { q: "Malware spreading in network.", sev: "Critical", ans: "Disconnect network", exp: "Worm spreading. Isolation stops infection.", opts: ["Ignore", "Disconnect network", "Add users", "Shutdown"] },
  { q: "Suspicious logs detected.", sev: "Medium", ans: "Use SIEM", exp: "Logs show anomaly. SIEM helps analyze threats.", opts: ["Use SIEM", "Ignore", "Delete logs", "Restart"] },
  { q: "Brute force attack ongoing.", sev: "Critical", ans: "Strong passwords", exp: "Weak credentials exploited. Strong passwords reduce risk.", opts: ["Ignore", "Strong passwords", "Share creds", "Use WAF"] },
  { q: "SQL injection attempt.", sev: "Critical", ans: "Use WAF", exp: "Web attack. WAF filters malicious input.", opts: ["Use Fail2Ban", "Use WAF", "Delete DB", "Shutdown DB"] },
];

export default function App() {
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [logs, setLogs] = useState([]);
  const [done, setDone] = useState(false);
  const [time, setTime] = useState(15);
  const [showExp, setShowExp] = useState(false);
  const [lastExp, setLastExp] = useState("");

  useEffect(() => {
    if (!started || done || showExp) return;
    if (time === 0) handleAnswer("No Answer");
    const t = setTimeout(() => setTime(time - 1), 1000);
    return () => clearTimeout(t);
  }, [time, started, done, showExp]);

  const handleAnswer = (opt) => {
    const correct = attacks[i].ans === opt;
    if (correct) setScore((s) => s + 1);

    setLogs((prev) => [
      { msg: attacks[i].q, choice: opt, result: correct ? "✔" : "✖", sev: attacks[i].sev },
      ...prev,
    ]);

    setLastExp(attacks[i].exp);
    setShowExp(true);
  };

  const next = () => {
    setShowExp(false);
    if (i + 1 < attacks.length) {
      setI(i + 1);
      setTime(15);
    } else {
      setDone(true);
    }
  };

  const rating = score >= 9 ? "Expert" : score >= 7 ? "Advanced" : score >= 5 ? "Intermediate" : "Beginner";

  const pieData = [
    { name: "Correct", value: score },
    { name: "Wrong", value: 10 - score },
  ];

  const barData = [
    { name: "Score", value: score },
    { name: "Remaining", value: 10 - score },
  ];

  if (!started) {
    return (
      <div className="p-6 bg-black min-h-screen text-green-400 font-mono">
        <Header />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
        <Card className="bg-black border border-green-500 shadow-[0_0_15px_#22c55e]">
          <CardContent className="space-y-4">
            <h1 className="text-xl font-bold">SOC Dashboard Login</h1>
            <Input placeholder="Learner Name" onChange={(e) => setName(e.target.value)} />
            <Input placeholder="Cyber Handle" onChange={(e) => setHandle(e.target.value)} />
            <Button onClick={() => setStarted(true)}>Start</Button>
          </CardContent>
        </Card>
        </motion.div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="p-6 bg-black min-h-screen text-green-400 font-mono">
        <Header />

        <div className="grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
        <Card className="bg-gray-800 border border-green-500 shadow-green-500/20 shadow-lg"><CardContent>
          <h2 className="font-bold">Final Report</h2>
          <p>{name}</p>
          <p>{handle}</p>
          <p>Score: {score}/10</p>
          <p>Rating: {rating}</p>
        </CardContent></Card></motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
        <Card className="bg-gray-800 border border-green-500 shadow-green-500/20 shadow-lg"><CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart><Pie data={pieData} dataKey="value" outerRadius={80}>
              {pieData.map((_, idx) => <Cell key={idx} fill={COLORS[idx]} />)}
            </Pie>
            </PieChart>
          </ResponsiveContainer>
        </CardContent></Card></motion.div>

        <Card className="col-span-2 bg-gray-800"><CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData}><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="value" /></BarChart>
          </ResponsiveContainer>
        </CardContent></Card>
        </div>
      </div>
    );
  }

  const sevColor = attacks[i].sev === "Critical" ? "text-red-500" : "text-yellow-400";

  return (
    <div className="p-6 min-h-screen text-green-400 bg-black font-mono">
      <Header />

      <div className="grid grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
        <Card className="bg-black border border-green-500 shadow-[0_0_15px_#22c55e]">
          <CardContent>
            <h2 className="font-bold">SOC Alert {i + 1}/10</h2>
            <p className={sevColor}>Severity: {attacks[i].sev}</p>
            <p className="my-3">{attacks[i].q}</p>
            <p>⏱ {time}s</p>

            <div className="grid grid-cols-2 gap-2 mt-3">
              {attacks[i].opts.map((o, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button onClick={() => handleAnswer(o)}>
                    {o}
                  </Button>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
        </motion.div>
      </div>

      <div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
        <Card className="bg-black border border-green-500 shadow-[0_0_15px_#22c55e]">
          <CardContent>
            <h3 className="font-bold">Live Logs</h3>
            <div className="h-64 overflow-auto text-sm mt-2 space-y-1">
              {logs.map((l, idx) => (
                <div
                  key={idx}
                  className={`font-mono text-xs ${
                    l.sev === "Critical" ? "text-red-500" : "text-yellow-400"
                  }`}
                >
                  [{l.sev}] {l.msg} → {l.choice} {l.result}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        </motion.div>
      </div>

      {showExp && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70">
          <Card className="bg-gray-800 w-96">
            <CardContent>
              <h3 className="font-bold mb-2">Attack Explanation</h3>
              <p>{lastExp}</p>
              <Button className="mt-4" onClick={next}>Next</Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

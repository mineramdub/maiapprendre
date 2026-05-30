import { useState } from 'react'
import HomeScreen from './components/HomeScreen'
import CaseView from './components/CaseView'

export default function App() {
  const [activeCase, setActiveCase] = useState(null)
  if (activeCase) return <CaseView caseData={activeCase} onBack={() => setActiveCase(null)} />
  return <HomeScreen onStart={c => setActiveCase(c)} />
}

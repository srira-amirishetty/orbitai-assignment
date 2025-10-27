import { useState } from 'react'
import axios from 'axios';
import { useEffect } from 'react';

function App() {

  const [response,setResponse]= useState([])
  const [gmatScore,setgmatScore] = useState("");

  const [showAdmissionChanceFilter,setshowAdmissionChanceFilter] = useState(false);
   
  const [admissionchance,setadmissionchance] = useState("")
  const [visibleGroups,setVisibleGroups] = useState([])
  const [showAcceptanceRateFilter,setshowAcceptanceRateFilter] = useState(false)
  const [gender,setGender] = useState("")
  const [showAvgGmatFilter,setshowAvgGmatFilter] = useState(false);
  const [acceptanceRate,setacceptanceRate] = useState("");
  const [avgGmat,setAvgGmat] = useState("");
  const [showUniversityFilter,setshowUniversityFilter] = useState(false);
  const [region,setRegion] = useState("");
  const [GPA,setGPA] = useState("");
  const [avgGPA,setAvgGPA] = useState("");
  const [University,setUniversity] = useState();
  const [showAvgGpaFilter,setshowAvgGpaFilter] = useState(false);

  useEffect(()=>{handleRegister()},[])

   useEffect(() => {
    setVisibleGroups(response)
  },[response])

  // console.log(visibleGroups)
  
   const handleRegister = async () => {
    try {
      const response = await axios.post("https://mba-mini-test-480449117413.us-central1.run.app/match-mba-test", {
        gmat_score: Number(gmatScore),
        gpa: Number(GPA)
      });
      setResponse(response.data);
      console.log(response.data)
    } catch (error) {
      console.error(error);
      alert('Request failed');
    }
  };

   const handleAdmissionChanceSelect = (name) => {
    setshowAdmissionChanceFilter(false);
    setadmissionchance(name)
  }

  const handleAcceptanceRateSelect = (rate) => {
    setshowAcceptanceRateFilter(false);
    setacceptanceRate(rate)
  }

  const handleAvgGmatSelect = (avgGmat) => {
    setshowAvgGmatFilter(false);
    setAvgGmat(avgGmat)
  }

  const handleUniversitySelect = (university) => {
    setshowUniversityFilter(false);
    setUniversity(university)
  }

  const handleAvgGpaSelect = (gpa) => {
    setshowAvgGpaFilter(false);
    setAvgGPA(gpa)
  }


useEffect(() => {
  if (!response || response.length === 0) return;

  let result = [...response];

  if (admissionchance === "Low to High") {
    result.sort((a, b) => a.admission_chance - b.admission_chance);
  } else if (admissionchance === "High to Low") {
    result.sort((a, b) => b.admission_chance - a.admission_chance);
  }

  if (acceptanceRate === "Low to High") {
    result.sort((a, b) => a.program_stats.acceptance_rate - b.program_stats.acceptance_rate);
  } else if (acceptanceRate === "High to Low") {
    result.sort((a, b) => b.program_stats.acceptance_rate - a.program_stats.acceptance_rate);
  }

  if (avgGmat === "Low to High") {
    result.sort((a, b) => a.program_stats.avg_gmat - b.program_stats.avg_gmat);
  } else if (avgGmat === "High to Low") {
    result.sort((a, b) => b.program_stats.avg_gmat - a.program_stats.avg_gmat);
  }

  if (avgGPA === "LowtoHigh") {
    result.sort((a, b) => a.program_stats.avg_gpa - b.program_stats.avg_gpa);
  } else if (avgGPA === "HightoLow") {
    result.sort((a, b) => b.program_stats.avg_gpa - a.program_stats.avg_gpa);
  }

  if (University === "A-Z") {
    result.sort((a, b) => a.university.localeCompare(b.university));
  } else if (University === "Z-A") {
    result.sort((a, b) => b.university.localeCompare(a.university));
  }

  setVisibleGroups(result);
}, [gmatScore, admissionchance, acceptanceRate, avgGmat, University, avgGPA]);



  const handleCloseTgModel = () =>{
    setShowTargetGroupPopup(false)
    setShowAll(false)
  }

  const handleshowAdmissionChanceFilter = () => {
    setshowAdmissionChanceFilter(!showAdmissionChanceFilter)
    setshowAcceptanceRateFilter(false)
    setshowAvgGmatFilter(false)
    setshowUniversityFilter(false)
    setshowAvgGpaFilter(false)
  }

  const handleshowAcceptanceRateFilter = () => {
    setshowAdmissionChanceFilter(false)
    setshowAcceptanceRateFilter(!showAcceptanceRateFilter)
    setshowAvgGmatFilter(false)
    setshowUniversityFilter(false)
    setshowAvgGpaFilter(false)
  }

  const handleshowAvgGmatFilter = () => {
    setshowAdmissionChanceFilter(false)
    setshowAcceptanceRateFilter(false)
    setshowAvgGmatFilter(!showAvgGmatFilter)
    setshowUniversityFilter(false)
    setshowAvgGpaFilter(false)
  }

  const handleshowUniversityFilter = () => {
    setshowAdmissionChanceFilter(false)
    setshowAcceptanceRateFilter(false)
    setshowAvgGmatFilter(false)
    setshowUniversityFilter(!showUniversityFilter)
    setshowAvgGpaFilter(false)
  }

  const handleshowAvgGpaFilter = () => {
    setshowAdmissionChanceFilter(false)
    setshowAcceptanceRateFilter(false)
    setshowAvgGmatFilter(false)
    setshowUniversityFilter(false)
    setshowAvgGpaFilter(!showAvgGpaFilter)    
  }

  return (
    <>
    <div className="bg-[#23145A] h-[100vh] ">
          <div className="flex justify-between">
            <div className="text-base font-bold text-[#FFFFFF]">
              {"Choose your University"}
            </div>

            <div className="flex gap-1">
              
            </div>
          </div>
          <div className='flex space-x-2'>
            <div className="border-[1px] border-[#8297BD] rounded-md w-[20vw] mt-2 pl-1 p-2 flex gap-5 justify-center items-center">
              <div className="pl-4">
              <svg  width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 14L11.6667 11.6667M13.3333 7.66667C13.3333 10.7963 10.7963 13.3333 7.66667 13.3333C4.53705 13.3333 2 10.7963 2 7.66667C2 4.53705 4.53705 2 7.66667 2C10.7963 2 13.3333 4.53705 13.3333 7.66667Z" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              </div>

            <input type="number" placeholder="GMAT Score" onChange={e=>setgmatScore(e.target.value)} value={gmatScore}
            className="placeholder-[#8297BD] text-white  w-full focus:outline-none focus:ring-0 focus:border-transparent
            " />
            </div>

            <div className="border-[1px] border-[#8297BD] rounded-md w-[20vw] mt-2 pl-1 p-2 flex gap-5 justify-center items-center">
              <div className="pl-4">
              <svg  width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 14L11.6667 11.6667M13.3333 7.66667C13.3333 10.7963 10.7963 13.3333 7.66667 13.3333C4.53705 13.3333 2 10.7963 2 7.66667C2 4.53705 4.53705 2 7.66667 2C10.7963 2 13.3333 4.53705 13.3333 7.66667Z" stroke="white" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              </div>

            <input type="number" placeholder="GPA" onChange={e=>setGPA(e.target.value)} value={GPA}
            className="placeholder-[#8297BD] text-white  w-full focus:outline-none focus:ring-0 focus:border-transparent
            " />
            </div>

            <button className='bg-blue-400 text-black px-4  rounded-md' onClick={handleRegister}>Submit</button>


          </div>

          <div className=" overflow-auto mt-[14px] scrollable-container">
            <table className="w-full bg-[#23145A] overflow-hidden pb-4">
              <thead className="bg-[#091234] h-[44px] sticky top-0 z-10">
                <tr className="text-[#E9BD4E] bg-[#091234] text-[14px] leading-[18px]">
                  <th className="px-2 text-left pl-4"></th>
                  <th className="px-5 text-left">
                    <div className="flex gap-1 justify-start relative text-left">{"Admission Chance"} 

                  <div onClick={() => setshowAdmissionChanceFilter(handleshowAdmissionChanceFilter)} >
                  <svg className={`transition-transform duration-200 ${showAdmissionChanceFilter ? 'rotate-180' : ''}`} width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.5 6L9 13.5L1.5 6L2.83125 4.66875L9 10.8375L15.1688 4.66875L16.5 6Z" fill="#E8EAED"/>
                  </svg>
                  </div>

                  {showAdmissionChanceFilter && 
                  <div className="absolute z-[1000] ml-32 mt-6 w-18 rounded-md text-[12px] shadow-lg bg-[#332270] text-white">
                    <div
                      className={`px-3 py-2 cursor-pointer rounded-t-md hover:bg-yellow hover:text-black border-b border-[#23145A] border-1 ${admissionchance === "High to Low" ? "bg-yellow-500 text-black" : ""}`}
                      onClick={() => handleAdmissionChanceSelect("High to Low")}
                    >
                      High to Low
                    </div>
                    <div
                      className={`px-3 py-2 rounded-b-md cursor-pointer hover:bg-yellow hover:text-black ${admissionchance === "Low to High" ? "bg-yellow-500 text-black" : ""}`}
                      onClick={() => handleAdmissionChanceSelect("Low to High")}
                    >
                      Low to High
                    </div>
                  </div>
                  }

                  </div>
                  </th>
                  <th  className="px-5 text-left">

                  <div className="flex gap-1 justify-start relative text-left">{"Acceptance Rate"} 
                  <div onClick={() => setshowAcceptanceRateFilter(handleshowAcceptanceRateFilter)} >
                  <svg className={`transition-transform duration-200 ${showAcceptanceRateFilter ? 'rotate-180' : ''}`} width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.5 6L9 13.5L1.5 6L2.83125 4.66875L9 10.8375L15.1688 4.66875L16.5 6Z" fill="#E8EAED"/>
                  </svg>
                  </div>

                  {showAcceptanceRateFilter && 
                  <div className="z-[1000] absolute ml-32 mt-6 w-18 text-[12px] rounded-md shadow-lg bg-[#332270] text-white">
                    <div
                      className={`px-3 py-2 cursor-pointer rounded-t-md hover:bg-yellow hover:text-black border-b border-[#23145A] border-1 ${acceptanceRate === "High to Low" ? "bg-yellow-500 text-black" : ""}`}
                      onClick={() => handleAcceptanceRateSelect("High to Low")}
                    >
                      High to Low
                    </div>
                    <div
                      className={`px-4 py-2  cursor-pointer hover:bg-yellow hover:text-black border-b border-[#23145A] border-1 ${acceptanceRate === "Low to High" ? "bg-yellow-500 text-black" : ""}`}
                      onClick={() => handleAcceptanceRateSelect("Low to High")}
                    >
                      Low to High
                    </div>
                  </div>
                  }

                  </div>
                  
                  </th>
                  
                  <th className="px-5 text-left">

                  <div className="flex gap-1 justify-start relative text-left ">{"Average GMAT Score"} 
                  <div onClick={() => setshowAvgGmatFilter(handleshowAvgGmatFilter)} >
                  <svg className={`transition-transform duration-200 ${showAvgGmatFilter ? 'rotate-180' : ''}`} width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.5 6L9 13.5L1.5 6L2.83125 4.66875L9 10.8375L15.1688 4.66875L16.5 6Z" fill="#E8EAED"/>
                  </svg>
                  </div>

                  {showAvgGmatFilter && 
                  <div className="z-[1000] absolute ml-40 mt-6 text-[12px] rounded-md shadow-lg bg-[#332270] text-white ">
                    <div
                      className={`px-3 py-2 cursor-pointer rounded-t-md whitespace-nowrap inline-block hover:bg-yellow hover:text-black border-b border-[#23145A] border-1 ${avgGmat === "High to Low" ? "bg-yellow-500 text-black" : ""}`}
                      onClick={() => handleAvgGmatSelect("High to Low")}
                    >
                      High to Low
                    </div>
                    <div
                      className={`px-3 py-2 rounded-b-md cursor-pointer whitespace-nowrap inline-block hover:bg-yellow hover:text-black ${avgGmat === "Low to High" ? "bg-yellow-500 text-black" : ""}`}
                      onClick={() => handleAvgGmatSelect("Low to High")}
                    >
                      Low to High
                    </div>
                  </div>
                  }
                  </div>

                  </th>

                  <th className="px-5 text-left">

                  <div className="flex gap-1 justify-start relative text-left ">{"Average GPA"} 
                  <div onClick={() => setshowAvgGpaFilter(handleshowAvgGpaFilter)} >
                  <svg className={`transition-transform duration-200 ${showAvgGpaFilter ? 'rotate-180' : ''}`} width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.5 6L9 13.5L1.5 6L2.83125 4.66875L9 10.8375L15.1688 4.66875L16.5 6Z" fill="#E8EAED"/>
                  </svg>
                  </div>

                  {showAvgGpaFilter && 
                  <div className="z-[1000] absolute ml-24 mt-6 text-[12px] rounded-md shadow-lg bg-[#332270] text-white ">
                    <div
                      className={`px-3 py-2 cursor-pointer rounded-t-md whitespace-nowrap inline-block hover:bg-yellow hover:text-black border-b border-[#23145A] border-1 ${avgGPA === "HightoLow" ? "bg-yellow-500 text-black" : ""}`}
                      onClick={() => handleAvgGpaSelect("HightoLow")}
                    >
                      High to Low
                    </div>
                    <div
                      className={`px-3 py-2 rounded-b-md cursor-pointer whitespace-nowrap inline-block hover:bg-yellow hover:text-black ${avgGPA === "LowtoHigh" ? "bg-yellow-500 text-black" : ""}`}
                      onClick={() => handleAvgGpaSelect("LowtoHigh")}
                    >
                      Low to High
                    </div>
                  </div>
                  }
                  </div>

                  </th>

                  <th className="px-5 text-left">
                    
                  <div className="flex gap-1 justify-start relative text-left">{"University Name"} 
                  <div onClick={() => setshowUniversityFilter(handleshowUniversityFilter)} >
                  <svg className={`transition-transform duration-200 ${showUniversityFilter ? 'rotate-180' : ''}`} width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.5 6L9 13.5L1.5 6L2.83125 4.66875L9 10.8375L15.1688 4.66875L16.5 6Z" fill="#E8EAED"/>
                  </svg>
                  </div>

                  {showUniversityFilter && 
                  <div className="z-[1000] absolute ml-20 mt-6 w-18 text-[12px] rounded-md shadow-lg bg-[#332270] text-white ">
                    <div
                      className={`px-3 py-2 cursor-pointer rounded-t-md hover:bg-yellow hover:text-black border-b border-[#23145A] border-1 ${University === "A-Z" ? "bg-yellow-500 text-black" : ""}`}
                      onClick={() => handleUniversitySelect("A-Z")}
                    >
                      A-Z
                    </div>
                    <div
                      className={`px-3 py-2 rounded-b-md cursor-pointer hover:bg-yellow hover:text-black ${University === "Z-A" ? "bg-yellow-500 text-black" : ""}`}
                      onClick={() => handleUniversitySelect("Z-A")}
                    >
                      Z-A
                    </div>
                  </div>
                  }
                  </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleGroups?.length > 0 ? (
                      <>
                        {visibleGroups?.map((item,rowIndex) => {
                          // const isExpanded = expandedRows[item.id || rowIndex];
                          return (
                            <tr className={
                              `border-b border-solid border-[#503193] font-normal text-sm hover:bg-[#5E33FF] bg-[#23145A] text-white ` 
                            }
                             key={`data-${item?.id}` || rowIndex}
                            //  onClick={clickontargetgroup(item?.id,index)} 
                             >
                              <td className="px-2 py-4 pl-4">
                                <div className="relative group cursor-pointer">
                                  
                                  <div className="max-w-[200px] truncate font-semibold">
                                  

                                  </div>
                                </div>
                              </td>
                              <td className="px-5 py-4">
                                <div className="relative group cursor-pointer">
                                  <p className="text-white font-normal text-[14px] absolute bg-[#1E1239] mt-[-25px] p-1 rounded-[10px] leading-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-fit">
                                    {item?.admission_chance}
                                  </p>
                                  <div className="max-w-[200px] truncate font-semibold">
                                  {item?.admission_chance}
                                  </div>
                                </div>
                              </td>
                              <td className="px-5 py-4">
                                <div className="relative group cursor-pointer">
                                  <p className="text-white font-normal text-[14px] absolute bg-[#1E1239] mt-[-25px] p-1 rounded-[10px] leading-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-fit">
                                    {item?.program_stats?.acceptance_rate}
                                  </p>
                                  <div className="max-w-[200px] truncate font-semibold">
                                  {item?.program_stats?.acceptance_rate}
                                  </div>
                                </div>
                              </td>
                              <td className="px-5 py-4">
                                <div className="relative group cursor-pointer">
                                  <p className="text-white font-normal text-[14px] absolute bg-[#1E1239] mt-[-25px] p-1 rounded-[10px] leading-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-fit">
                                    {item?.program_stats?.avg_gmat}
                                  </p>
                                  <div className="max-w-[200px] truncate font-semibold">
                                   {item?.program_stats?.avg_gmat}
                                  </div>
                                </div>
                              </td>
                              <td className="px-5 py-4">
                                <div className="relative group cursor-pointer">
                                  <p className="text-white font-normal text-[14px] absolute bg-[#1E1239] mt-[-25px] p-1 rounded-[10px] leading-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-fit">
                                    {item?.program_stats?.avg_gpa}
                                  </p>
                                  <div className="max-w-[200px] truncate font-semibold">
                                  {item?.program_stats?.avg_gpa}
                                  </div>
                                </div>
                              </td>
                              <td className="px-5 py-4">
                                <div className="relative group cursor-pointer">
                                  <p className="text-white font-normal text-[14px] absolute bg-[#1E1239] mt-[-25px] p-1 rounded-[10px] leading-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-fit">
                                    {item?.university}
                                  </p>
                                  <div className="max-w-[200px] truncate font-semibold">
                                    {item?.university}
                                  </div>
                                </div>
                              </td>

                            </tr>
  
                          )
                        })}
                      </>
                    ) : (
                      <>
                        <tr className="bg-[#332270] text-white font-normal border-b-[1px] border-[#8297BD]">
                          <td colSpan={6} className="px-6 py-6 text-[18px] text-center">
                            No Rule Data Found!
                          </td>
                        </tr>
                      </>
                    )}
              </tbody>
            </table>
          </div>

          <div className="mx-auto text-center gap-5 flex justify-center pt-5">
            <div onClick={handleCloseTgModel} className="text-white border-2 px-5 py-2 rounded-full border-white w-[100px]">
              Back
            </div>
          </div>
          </div>
    </>
  )
}

export default App

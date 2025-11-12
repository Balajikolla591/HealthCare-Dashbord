import './App.css';
import React, { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";


function App() {
  const [doctorsData, setDoctorsData] = useState(null);
  const [error, setError] = useState(null);
  const [activeIndex, setActiveIndex] = useState(3);
  const [patientData, setPatientData] = useState({});
  const [chartData, setChartData] = useState([]);
  const [selectedData, setSelectedData] = useState([]); // default last month

  const handlePointClick = (pointData) => {
    if (pointData) {
      setSelectedData(chartData[pointData.activeIndex]);
    }
  };

  const ChartDataMap = (patientData) => {
    return patientData.map(item => ({
    month: `${item.month}, ${item.year}`,
    systolic: item.blood_pressure?.systolic?.value ?? null,
    diastolic: item.blood_pressure?.diastolic?.value ?? null,
    respiratoryRate: item.respiratory_rate?.value ?? null,
    temperature: item.temperature?.value ?? null,
    heartRate: item.heart_rate?.value ?? null
  }));
  }

  useEffect(() => {
    const username = process.env.REACT_APP_USERNAME;
    const password = process.env.REACT_APP_PASSWORD;
    const url = process.env.REACT_APP_API_URL;

    const auth = btoa(`${username}:${password}`);

    const fetchData = async () => {
      try {
        const response = await fetch(url, {
          headers: {
            'Authorization': `Basic ${auth}`,
            'Content-Type': 'application/json',
          },
        });
        if (!response.ok) throw new Error(`Status: ${response.status}`);
        const json = await response.json();
        setDoctorsData(json);
        setPatientData(json[3]);
        setChartData(ChartDataMap(json[3].diagnosis_history));
         console.log(chartData);
         setSelectedData(ChartDataMap(json[3].diagnosis_history)[0]);

        // setSelectedData(])
      } catch (err) {
        setError(err.message);
      }
    };

    fetchData();

  }, []);

  const patientDataClick = (Patients, index) => {
    console.log("Patient Data:", Patients);
    setPatientData(Patients);
    setActiveIndex(index);
     setChartData(ChartDataMap(Patients.diagnosis_history));
         console.log(chartData);
         setSelectedData(chartData[0]);

  };

  if (!doctorsData) return <div>Loading...</div>;
  return (
    <>
      <div className='main-container'>
        <nav className="navbar" >


          <ol className="nav-left">
            <li>
              <img className="logo-img" src="/assests/TestLogo.jpg" alt="logo" />
            </li>
          </ol>


          <ol className="nav-center">
            <li>
              <img src="/assests/home_FILL0_wght300_GRAD0_opsz24.jpg" alt="search" />
              Overview
            </li>

            <li className="highlight-patient">
              <img src="/assests/group_FILL0_wght300_GRAD0_opsz24.jpg" alt="Patient" />
              Patient
            </li>

            <li>
              <img src="/assests/BirthIcon.jpg" alt="Messages" />
              Messages
            </li>

            <li>
              <img src="/assests/credit_card_FILL0_wght300_GRAD0_opsz24.jpg" alt="Transactions" />
              Transactions
            </li>
          </ol>


          <ol className="nav-info">
            <li >
              <img className="doctor-img" src="/assests/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc.jpg" alt="" />
              <span>Dr. Jose Simmons <br /> General Practitioner</span>
            </li>
          </ol>


          <ol className="nav-right">
            <li><img src="/assests/settings_FILL0_wght300_GRAD0_opsz24.jpg" alt="setting" /></li>
            <li><img src="/assests/more_vert_FILL0_wght300_GRAD0_opsz24@2x.jpg" alt="dots" /></li>
          </ol>

        </nav>
        <div class="container-fluid">
          <div class="row">
            <div class="col-2">
              <div className="sidebar">
                <div className="title-row">
                  <span>Patients</span>
                  <img className="search-icon" src="assests/search_FILL0_wght300_GRAD0_opsz24.jpg" alt="search" />
                </div>
                <ul>
                  {doctorsData.map((Patients, index) => (
                    <li onClick={() => patientDataClick(Patients, index)} style={
                      (activeIndex === index ? { backgroundColor: "blue", color: "white" } : {})
                    } key={index}><img src={Patients?.profile_picture} alt="man" /> <div>{Patients?.name} <br /> <span> {Patients?.gender} {Patients?.age} </span> </div> </li>
                  ))}
                </ul>
              </div>
            </div>
            <div class="col-7">
              <div className="diagnosis-container">
                <h2>Diagnosis History</h2>

                <div className="chart-section">
                  <div className="chart-header">
                    <h3>Blood Pressure</h3>
                    <span>Last 6 months</span>
                  </div>

                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={chartData} onClick={handlePointClick}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis domain={[60, 180]} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="systolic"
                        stroke="#E46EBE"
                        strokeWidth={3}
                        activeDot={{ r: 6 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="diastolic"
                        stroke="#7B91F8"
                        strokeWidth={3}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>

                  <div className="legend">
                    <div className="legend-item">
                      <span className="circle systolic"></span>Systolic: {selectedData.systolic}
                    </div>
                    <div className="legend-item">
                      <span className="circle diastolic"></span>Diastolic: {selectedData.diastolic}
                    </div>
                  </div>
                </div>
  <div class="row flexCard">
                    <div class="col">
                      <li><img src="assests/respiratory rate@2x.jpg" alt="lungs" /></li>
                      <span>Respiratory Rate</span>
                      <h2>{selectedData.respiratoryRate} bpm</h2>
                      <span>Normal</span>
                    </div>
                    <div class="col">
                      <li><img src="assests/temperature@2x.jpg" alt="temp" /></li>
                      <span>Temperature</span>
                      <h2>{selectedData.temperature}°F</h2>
                      <span>Normal</span>
                    </div>
                    <div class="col">
                      <li><img src="assests/HeartBPM@2x.jpg" alt="heart" /></li>
                      <span>Heart rate</span> 
                      <h2>{selectedData.heartRate} bpm</h2>
                      <span>{selectedData.heartRate > 80 ? "Higher than Average" : "Lower than Average"}</span>
                    </div>
                  </div>
              </div>
              <div className='center-card'>
                <p className='Disgnosis-history mr-3'>Disgnostic List</p>
                <div class="container mt-4">
                  <div class="table-responsive">
                    <table class="table table-striped table-hover table-bordered">
                      <thead class="table-primary">
                        <tr>
                          <th>Name</th>
                          <th>Description</th>
                          <th>Status</th>
                        </tr>
                      </thead>

                      <tbody>
                        {patientData.diagnostic_list.map((diagnostic, index) => (
                          <tr key={index}>
                            <td>{diagnostic.name}</td>
                            <td>{diagnostic.description}</td>
                            <td>{diagnostic.status}</td>
                          </tr>
                        ))}

                      </tbody>
                      {/* <tr>
          <td>1</td>
          <td>Emily Williams</td>
          <td>Female</td>
          <td>18</td>
          <td>Normal</td>
        </tr>

        <tr>
          <td>2</td>
          <td>Ryan Johnson</td>
          <td>Male</td>
          <td>45</td>
          <td>Fever</td>
        </tr> */}
                      {/* </tbody> */}
                    </table>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-3">
              <div className="patient-info">

                <img src={patientData.profile_picture} className="profile-man" alt="profile" />
                <h3 className="name">{patientData.name}</h3>

                <div className="row-info">
                  <img src="assests/calendar_today_FILL0_wght300_GRAD0_opsz24.jpg" alt="" />
                  <div className="item">
                    Date Of Birth <br />
                    <span>{patientData.date_of_birth}</span>
                  </div>
                </div>

                <div className="row-info">
                  <img src="assests/FemaleIcon.jpg" alt="" />
                  <div className="item">
                    Gender <br />
                    <span>{patientData.gender}</span>
                  </div>
                </div>

                <div className="row-info">
                  <img src="assests/PhoneIcon.jpg" alt="" />
                  <div className="item">
                    Contact Info. <br />
                    <span>{patientData.phone_number}</span>
                  </div>
                </div>

                <div className="row-info">
                  <img src="assests/PhoneIcon.jpg" alt="" />
                  <div className="item">
                    Emergency Contacts <br />
                    <span>{patientData.emergency_contact}</span>
                  </div>
                </div>

                <div className="row-info">
                  <img src="assests/InsuranceIcon.jpg" alt="" />
                  <div className="item">
                    Insurance Provider <br />
                    <span>{patientData.insurance_type}</span>
                  </div>
                </div>

                <h4 className="show-info">Show All Information</h4>
              </div>
              <div className='right-card mt-4'>
                <h3>Lab Results</h3>

                <ul class="lab-list">
                  {patientData.lab_results.map((lab, index) => (
                    <li key={index} class="lab-item">
                      <span>{lab}</span>
                      <img src="assests/download_FILL0_wght300_GRAD0_opsz24 (1)@2x.jpg" alt="download" />
                    </li>
                  ))}
                </ul>
              </div>


            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

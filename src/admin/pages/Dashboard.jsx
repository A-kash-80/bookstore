import React from 'react'
import Adminheader from '../components/Adminheader'
import Sidebar from '../components/Sidebar'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook, faUsers, faUserTie } from '@fortawesome/free-solid-svg-icons'
import { faUserAlt } from '@fortawesome/free-regular-svg-icons/faUserAlt'
import { faUser } from '@fortawesome/free-regular-svg-icons/faUser'
import { faEmpire } from '@fortawesome/free-brands-svg-icons'
import { ResponsiveContainer ,} from 'recharts';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { generateMockData, RechartsDevtools } from '@recharts/devtools';
import { Pie, PieChart } from 'recharts';
const data = generateMockData(6, 823);
const data01 = [
  { name: 'Group A', value: 400 },
  { name: 'Group B', value: 300 },
  { name: 'Group C', value: 300 },
  { name: 'Group D', value: 200 },
];
const data02 = [
  { name: 'A1', value: 100 },
  { name: 'A2', value: 300 },
  { name: 'B1', value: 100 },
  { name: 'B2', value: 80 },
  { name: 'B3', value: 40 },
  { name: 'B4', value: 30 },
  { name: 'B5', value: 50 },
  { name: 'C1', value: 100 },
  { name: 'C2', value: 200 },
  { name: 'D1', value: 150 },
  { name: 'D2', value: 50 },
];

function Dashboard() {
  return (
    <>
      <Adminheader/>
      <div className='md:grid grid-cols-5'>
        <div className='col-span-1'>
          <Sidebar/>

        </div>
        <div className='col-span-4'>
          <div className='md:grid grid-cols-3 mx-5 my-5 gap-10 mt-5'>
            <div className='bg-blue-900 p-5 rounded flex'>
              <FontAwesomeIcon icon={faBook} className='text-5xl text-white'/>
              <div className='text-white text-center ml-5'>
                <h1>Total Number of books</h1>
                <h1>100+</h1>
              </div>
            </div>
            <div className='bg-green-900 p-5 rounded flex'>
              <FontAwesomeIcon icon={faUsers} className='text-5xl text-white'/>
              <div className='text-white text-center ml-5'>
                <h1>Total Number of Users</h1>
                <h1>100+</h1>
              </div>
            </div>
            <div className='bg-yellow-500 p-5 rounded flex'>
              <FontAwesomeIcon icon={faUserTie} className='text-5xl text-white'/>
              <div className='text-white text-center ml-5'>
                <h1>Total Number of Employee</h1>
                <h1>100+</h1>
              </div>
            </div>
          </div>
          
        {/* grid chart */}
          <div className='md:grid grid-cols-2 p-5 mt-10'>
            <div className='font-bold text-center'>
              Book Purchase Ratio
            </div>
            <div className='font-bold text-center'>
              Growth Ratio(Yearly)
            </div>
            
          <div>
              
            </div>
            <div>
              
            </div>

          </div>

           {/* Book purchase ratio-chart*/}
          <div className='md:grid grid-cols-2 p-5 mt-10'>
            <div >
              <ResponsiveContainer width={'100%'} height={'300'}>
                    <BarChart  responsive  data={data} margin={{  top: 5,  right: 0, left: 0, bottom: 5, }}>
      <CartesianGrid />
      <XAxis dataKey="label" />
      <YAxis width="auto" />
      <Tooltip />
      <Legend />
      <Bar fill='rgba(13, 35, 232, 0.6)' dataKey="x" radius={[10, 10, 0, 0]} />
      <Bar fill='#e21313' dataKey="y" radius={[10, 10, 0, 0]} />
      <RechartsDevtools />
    </BarChart>
              </ResponsiveContainer>
            </div>

            <div>
              {/* growth ratio pi-chart */}
               <ResponsiveContainer width={'100%'} height={'300'}> 
                  <PieChart
      
      responsive
    >
      <Pie
        data={data01}
        dataKey="value"
        cx="50%"
        cy="50%"
        outerRadius="50%"
        fill="#160be6"
        stroke="white"
       
      />
      <Pie
        data={data02}
        dataKey="value"
        cx="50%"
        cy="50%"
        innerRadius="60%"
        outerRadius="80%"
        fill="#d71e1e"
        stroke="white"
        label
    
      />
      <Tooltip  />
      <RechartsDevtools />
    </PieChart>
               </ResponsiveContainer>
            </div>
            
          <div>
              
            </div>
            <div>
              
            </div>

          </div>

        </div>

      </div>
      </>
  )
}

export default Dashboard
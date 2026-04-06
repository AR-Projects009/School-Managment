import React, { useState } from "react";
import "../Admin_Panel_CSS/Dashboard.css";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  Label,
  ResponsiveContainer,
} from "recharts";
import {
  BsChatLeftTextFill,
  BsClipboardDataFill,
  BsPeopleFill,
  BsPersonBadgeFill,
  BsChevronRight,
  BsChatHeart,
} from "react-icons/bs";
function Dashboard() {
  const cards = [
    {
      id: 1,
      icon: <BsPeopleFill />,
      title: "Total Students",
      value: "6506",

      color: "#000000ff",
      tcolor: "#f8fafc",
    },
    {
      id: 2,
      icon: <BsPersonBadgeFill />,
      title: "Total Teachers",
      value: "6506",
      sicon: <BarProp />,
      color: "#f8fafc",
      tcolor: "#1c2634",
    },
    {
      id: 3,
      icon: <BsClipboardDataFill />,
      title: "Today's Attendance",
      present: "50",
      absent: "600",
      ptext: "Present",
      atext: "Absent",
      color: "#000000ff",
      tcolor: "#f8fafc",
    },
    {
      id: 4,
      icon: <BsChatLeftTextFill />,
      title: "Pending Complaints",
      value: "6506",
      sicon: <BarProp />,
      color: "#f8fafc",
      tcolor: "#1c2634",
    },
  ];

  const students = [
    { id: 1, name: "Ahmed Khan", class: "8A" },
    { id: 2, name: "Fatima Ali", class: "7B" },
    { id: 3, name: "Rehan Singh", class: "9C" },
    { id: 4, name: "Saba Khatun", class: "10A" },
  ];

  const paymentData = [
    { name: "Paid", value: 50, color: "#1df01d" },
    { name: "Due", value: 50, color: "#ec581e" },
  ];
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload?.length) {
      return (
        <div className="bg-white px-3 py-2 rounded shadow text-sm">
          <p className="font-semibold">{payload[0].name}</p>
          <p>{payload[0].value}%</p>
        </div>
      );
    }
    return null;
  };

  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <main className="dashboard">
      <div className="tab">
        <h1>Dashboard</h1>
      </div>
      {/* Card Container Start */}
      <div className="cards">
        {cards.map((card) => (
          <div key={card.id} className="cards-container">
            <div
              className="cards-header "
              style={{
                backgroundColor: card.color,
                color: card.tcolor,
              }}
            >
              <div className="cards-header-icon" style={{ color: card.tcolor }}>
                {card.icon}
              </div>
              <h2 className="cards-header-text-title">{card.title}</h2>
            </div>
            <div className="cards-main">
              <div className="cards-main-text">
                <h1>{card.value}</h1>
                <div className="card-main-attendance">
                  <div className="card-attendance-present">
                    <h2>{card.present}</h2>
                    <h4>{card.ptext}</h4>
                  </div>
                  <div className="card-attendance-present">
                    <h2>{card.absent}</h2>
                    <h4>{card.atext}</h4>
                  </div>
                </div>
                <h3>{card.title}</h3>
              </div>
              <div className="cards-main-icon">
                <h1>{card.icon}</h1>
              </div>
            </div>
          </div>
        ))}
        {/* Card Container End*/}
      </div>
      {/* Student Management Start*/}
      <div className="middle-container">
        <div className="sm-container">
          <div className="sm-header">
            <h1>Student Management</h1>
            <button>Add Student</button>
          </div>
          <div className="sm-main">
            <table className="student-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Class & Section</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.class}</td>
                    <td>
                      <button className="view-btn">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button className="view-all-btn">
              View All Students <BsChevronRight className="view-all-btn-icon" />
            </button>
          </div>
        </div>
        {/* Student Management End*/}
        {/* Payment Status Start */}

        <div className="ps-container">
          <div className="ps-header">
            <h1>Payment Status</h1>
            <button>
              View All
              <BsChevronRight className="ps-header-btn-icon " />
            </button>
          </div>
          <div className="ps-main">
            <div className="ps-left">
              {paymentData.map((item) => (
                <div key={item.name} className="payment-container">
                  <h2>{item.name}</h2>

                  <h1 style={{ color: item.color }}>{item.value}%</h1>

                  <div className="payment">
                    <div
                      className={`${item.name.toLowerCase()}-percentage`}
                      style={{
                        width: `${item.value}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}

              <div className="payment-container-btn">
                <button>
                  View All <BsChevronRight />
                </button>
              </div>
            </div>

            <div className="ps-right">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={paymentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55} // donut style
                    outerRadius={90}
                    dataKey="value"
                    activeIndex={activeIndex}
                    onMouseEnter={(_, index) => setActiveIndex(index)}
                    label
                  >
                    <Label
                      value="Fees "
                      position="center"
                      style={{ fontSize: "25px", fill: "#ffffffff" }}
                    />
                    {paymentData.map((item, index) => (
                      <Cell key={index} fill={item.color} />
                    ))}
                  </Pie>

                  <Tooltip content={<CustomTooltip />} />
                  <Legend verticalAlign="bottom" />
                </PieChart>
              </ResponsiveContainer>

              <div className="ps-right-bottom">
                <div className="ps-bottom-paid-btn">
                  <button>
                    Paid <BsChevronRight />
                  </button>
                </div>
                <div className="ps-bottom-due-btn">
                  <button>
                    Due <BsChevronRight />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Status End */}
      </div>
    </main>
  );
}

export default Dashboard;

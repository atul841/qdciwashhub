import { 
  FaHome, 
  FaTachometerAlt, 
  FaUsers, 
  FaChartBar, 
  FaCog, 
  FaQuestionCircle, 
  FaCreditCard 
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">Atul</div>

      <ul className="sidebar-menu">
        <li>
          <span className="icon"><FaHome /></span>
          <span className="label">Home</span>
        </li>

        <li>
          <span className="icon"><FaTachometerAlt /></span>
          <span className="label">Dashboard</span>
        </li>

        <li>
          <span className="icon"><FaUsers /></span>
          <span className="label">Customer</span>
        </li>

        <li>
          <span className="icon"><FaChartBar /></span>
          <span className="label">Reports</span>
        </li>

        <li>
          <span className="icon"><FaCog /></span>
          <span className="label">Setup</span>
        </li>
      
        <li>
          <span className="icon"><FaQuestionCircle /></span>
          <span className="label">Support</span>
        </li>

        <li>
          <span className="icon"><FaCreditCard /></span>
          <span className="label">Subscription</span>
        </li>
      </ul>
    </div>
  );
}
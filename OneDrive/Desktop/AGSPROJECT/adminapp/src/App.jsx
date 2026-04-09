import { Routes, Route,useNavigate } from "react-router-dom";
import Placement from './Compnonud/Placement/placement';
import UploadImage from './Compnonud/UploadImage/UploadImage';
import Faculty from './Compnonud/Faculty/Faculty';
import CreateMyCourse from './Compnonud/CreateMyCourse';
import Navbar from "./Compnonud/Navbar";
import Slide from "./Compnonud/Slideimage/Slide";
import Home from "./Compnonud/Home";
import AddPlacement from "./Compnonud/Placement/AddPlacement";
import UpdatePlacement from "./Compnonud/Placement/UpdatePlacement";
import Facultyadd from "./Compnonud/Faculty/Facultyadd";
import UpdateFaculty from "./Compnonud/Faculty/UpdateFaculty";
import Slideimage from "./Compnonud/Slideimage/Slideimage";
import AddUploadlimage from "./Compnonud/UploadImage/AddUploadlimage";
import Email from "./Compnonud/Emial/Email";
import Drive from "./Compnonud/PlacmentDrive/Drive";
import AddDrive from "./Compnonud/PlacmentDrive/AddDrive";
import UpdateDrive from "./Compnonud/PlacmentDrive/UpdateDrive";
import OffOnlineList from "./Compnonud/Off&Online/OffOnlineList";
import AddOffOnline from "./Compnonud/Off&Online/AddOffOnline";
import UpdateOffOnline from "./Compnonud/Off&Online/UpdateOffOnline";
import AdminLogin from "./Compnonud/AdminLogin";

function App() {
  const navigate = useNavigate();

  const handleLogout = () => {
alert("logout succesfully");
navigate("/");
    
  };
  return (
    <Routes>

      {/* LOGIN PAGE (NO HEADER, NO NAVBAR) */}
      <Route path="/" element={<AdminLogin />} />

      {/* DASHBOARD PAGES */}
      <Route
        path="/*"
        element={
          <>
           {/* HEADER */}
<div className="fixed top-0 left-0 right-0 z-50 w-full bg-white py-3 shadow-lg border-b border-gray-200">
  <div className="relative w-full px-4">

    {/* LEFT — Logo */}
    <div className="flex items-center">
      <img
        src="https://www.sssit.info/images/SSSIT_Logo3.png"
        alt="SSSIT"
        width={350}
        height={80}
        className="ml-4"
      />
    </div>

    {/* CENTER — Email & Mobile */}
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
      <p className="text-lg font-bold mb-1 hover:text-blue-600">
        <a href="mailto:admin@sssit.info" className="text-black no-underline">
          Email: admin@sssit.info
        </a>
      </p>
      <p className="text-lg font-semibold hover:text-blue-600">
        Mobile: 9866144861 / 7032703254 / 7032703253
      </p>
    </div>

    {/* RIGHT — Social Icons */}
    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-4">
      <img src="https://tse3.mm.bing.net/th/id/OIP.S5xxAy0SOqjnkgjK0aEivAHaHa?pid=Api&P=0&h=180" width={60}/>
      <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" width={30}/>
      <img src="https://img.icons8.com/?size=100&id=ClbD5JTFM7FA&format=png&color=000000" width={45}/>
      <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" width={30}/>
      <img src="https://img.icons8.com/?size=100&id=19318&format=png&color=000000" width={45}/>
      <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-full bg-gray-600 text-white hover:bg-gray-700 transition"
            >
              Logout
            </button>
    </div>
  </div>
</div>


            {/* BODY */}
            <div className="flex min-h-screen mt-[120px]">
              <Navbar />
              <main className="flex-grow p-6 bg-gray-50">
                <Routes>
                  <Route path="home" element={<Home />} />
                  <Route path="placement" element={<Placement />} />
                  <Route path="addPlacement" element={<AddPlacement />} />
                  <Route path="upload" element={<UploadImage />} />
                  <Route path="faculty" element={<Faculty />} />
                  <Route path="addcourse" element={<CreateMyCourse />} />
                  <Route path="addimage" element={<Slide />} />
                  <Route path="placementedit/:id" element={<UpdatePlacement />} />
                  <Route path="addFaculty" element={<Facultyadd />} />
                  <Route path="facultyedit/:id" element={<UpdateFaculty />} />
                  <Route path="Slideimage" element={<Slideimage />} />
                  <Route path="uploadimage" element={<AddUploadlimage />} />
                  <Route path="email" element={<Email />} />
                  <Route path="drive" element={<Drive />} />
                  <Route path="addDrive" element={<AddDrive />} />
                  <Route path="off&online" element={<OffOnlineList />} />
                  <Route path="updateDrive/:companyname" element={<UpdateDrive />} />
                  <Route path="AddOffOn" element={<AddOffOnline />} />
                  <Route path="updateOffOnline/:sno" element={<UpdateOffOnline />} />
                </Routes>
              </main>
            </div>
          </>
        }
      />

    </Routes>
  );
}

export default App;
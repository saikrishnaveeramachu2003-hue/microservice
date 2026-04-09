import React from 'react';

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8 top-[120px]">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 lg:p-12">
          <div className="space-y-6 leading-relaxed">
            <p className="text-xl text-gray-800 font-semibold">
              <span className="text-2xl text-blue-600 font-bold">SSSIT Computer Education</span> 
              has been committed to providing the highest-quality, need-based training to its clients. 
              We are a 100% Economic Empowerment Company, driven by our team's passion for training 
              and development and our commitment to excellence.
            </p>

            <p className="text-lg text-gray-700">
              A Visionary with more than 25 years of Experience in the IT Industry,{' '}
              <span className="font-bold text-blue-600">Mr. V. Ramesh</span> is at the helm of 
              affairs at <span className="font-bold text-blue-600">SSSIT Computer Education</span>, 
              steering it towards Excellence. <span className="font-bold text-blue-600">SSSIT Computer Education</span> 
              is founded in the year 1999 and is operating for over 25 years.{' '}
              <span className="font-bold text-blue-600">SSSIT Computer Education</span> has worked 
              steadily to achieve excellence in Computer Education and Training, Software Development, 
              Corporate Training and Consultancy.{' '}
              <span className="font-bold text-blue-600">SSSIT Computer Education</span> is approved 
              by <span className="font-bold text-green-600">DGET Govt. of India</span>.
            </p>

            <div className="pt-6 border-t border-gray-200">
              <p className="text-2xl font-bold text-gray-900 mb-4">
                <span className="text-blue-600">What We Believe?</span>
              </p>
              <p className="text-lg text-gray-700 mb-4">
                We believe that the rich learning process our programs offer can affect powerful 
                and positive transformation in individuals, in student communities, educational 
                institutions and the corporate houses.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl">
                  <p className="text-lg text-gray-700">
                    Our courses are tailored to client's requirements with a structure that is 
                    flexible and designed to match clients' available time and budget. SSSIT 
                    Computer Education produces its own material which can be competitive to 
                    the reputable materials in the open market.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-xl">
                  <p className="text-lg text-gray-700">
                    We pursue the highest quality in all our training programs by ensuring that 
                    our material is relevant and unit standard aligned; our facilitators are 
                    experts in their respective fields.
                  </p>
                </div>
              </div>

              <p className="text-lg text-gray-700 mt-6">
                Because of the above we, <span className="font-bold text-blue-600">SSSIT Computer Education</span> 
                is rated as one of the <span className="font-bold text-green-600">
                Best Software Training Institutes in Hyderabad, Kukatpally & KPHB by trained students
                </span>. We are rated as{' '}
                <span className="font-bold text-orange-600">Best DotNet Training institute</span>,{' '}
                <span className="font-bold text-green-600">Best Java Training Institute</span>,{' '}
                <span className="font-bold text-purple-600">Best Python Training Institute</span> 
                and <span className="font-bold text-pink-600">Best Angular Training Institute</span> 
                in Hyderabad by some students.
              </p>

              <p className="text-lg font-semibold text-gray-800 mt-4 text-center bg-gradient-to-r from-blue-100 to-indigo-100 py-3 px-6 rounded-full">
                Our training consists of more real time scenarios with the Industry Aligned Curriculum
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
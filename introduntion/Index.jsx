import React from 'react'

const MinimalProfile = () => {
    const profile = {
        name: 'Yav',
        age: 20,
        gender: 'Male',
        position: 'Student',
        university: 'ITC',
        avatar: 'https://i.pinimg.com/736x/f6/83/6f/f6836f923cc2d22724c8a5be89204512.jpg'
    }

    return (
        <div className='min-h-screen bg-gray-900 flex items-center justify-center p-4'>
            <div className='max-w-sm w-full'>
                {/* Profile Image */}
                <div className='relative mb-8'>
                    <div className='w-32 h-32 mx-auto'>
                        <img 
                            src={profile.avatar} 
                            alt={profile.name}
                            className='w-full h-full rounded-full object-cover border-4 border-indigo-500 shadow-2xl'
                        />
                    </div>
                    <div className='absolute inset-0 flex items-center justify-center'>
                        <div className='w-32 h-32 rounded-full border-2 border-white opacity-20'></div>
                    </div>
                </div>

                {/* Profile Content */}
                <div className='bg-gray-800 rounded-2xl p-8 shadow-2xl'>
                    <div className='text-center mb-6'>
                        <h1 className='text-3xl font-bold text-white mb-2'>{profile.name}</h1>
                        <p className='text-indigo-400 font-medium'>{profile.position} @ {profile.university}</p>
                    </div>

                    <div className='space-y-4'>
                        <DetailItem label="Age" value={profile.age} />
                        <DetailItem label="Gender" value={profile.gender} />
                        <DetailItem label="Status" value="Active" />
                    </div>

                    <div className='mt-8 pt-6 border-t border-gray-700'>
                        <button className='w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-200 transform hover:scale-105'>
                            View Full Profile
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

const DetailItem = ({ label, value }) => (
    <div className='flex justify-between items-center py-2 border-b border-gray-700 last:border-b-0'>
        <span className='text-gray-400'>{label}</span>
        <span className='text-white font-medium'>{value}</span>
    </div>
)

export default MinimalProfile
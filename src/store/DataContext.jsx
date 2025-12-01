import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [drives, setDrives] = useState([]);
  const [projects, setProjects] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [interns, setInterns] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [applications, setApplications] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [ngos, setNgos] = useState([]);

  // Load from local storage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('teamckb_data');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setDrives(parsed.drives || []);
      setProjects(parsed.projects || []);
      setVolunteers(parsed.volunteers || []);
      setInterns(parsed.interns || []);
      setTestimonials(parsed.testimonials || []);
      setApplications(parsed.applications || []);
      setFeedback(parsed.feedback || []);
      setNgos(parsed.ngos || []);
    } else {
      // Initial mock data
      const initialNGOs = [
        {
          id: "five-fold-maitry",
          name: "Five Fold Maitri Society (Regd.)",
          description: "Operating the 'Chalo Khushiyan Batein' initiative, this society ensures no one in Nagpur sleeps hungry by providing quality food and education to the underprivileged.",
          categories: ["Food", "Education", "Healthcare"],
          image: "https://www.chalokhushiyanbatein.in/images/updated_slider_2.jpg",
          verified: true,
          impactStats: [
            { label: "Monthly Langar Meals", value: "127,600+" },
            { label: "Surplus Food Collected", value: "27,441+" },
            { label: "Total Lives Impacted", value: "198,918+" },
            { label: "Trees Planted & Protected", value: "12,500+" }
          ]
        },
        {
          id: "template-ngo",
          name: "Nagpur Care Foundation",
          description: "A grassroots organization focused on providing medical aid and sanitation kits to the slum areas of North Nagpur.",
          categories: ["Healthcare", "Sanitation"],
          image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop",
          verified: true,
          impactStats: [
            { label: "Lives Impacted", value: "5,000+" },
            { label: "Health Kits Distributed", value: "2,500+" }
          ]
        }
      ];

      const initialDrives = [
        { id: 1, title: 'Summer Blood Donation Drive', date: '2024-06-15', location: 'City Center', description: 'Join us for our annual summer blood donation drive.' },
        { id: 2, title: 'Clean City Campaign', date: '2024-07-20', location: 'West Park', description: 'Helping keep our neighborhoods clean and green.' },
      ];

      setNGOs(initialNGOs);
      setDrives(initialDrives);
      setProjects([
        { id: 1, title: 'Literacy for All', status: 'Ongoing', description: 'Education initiatives for underprivileged children.' },
        { id: 2, title: 'Green Earth', status: 'Completed', description: 'Tree plantation drive across 10 districts.' },
      ]);
      setTestimonials([
        { id: 1, name: 'Rahul Sharma', role: 'Volunteer', text: 'Working with TeamCKB has been a life-changing experience.' },
        { id: 2, name: 'Ananya Iyer', role: 'Intern', text: 'The internship provided me with great professional and personal growth.' },
      ]);
      
      saveData({ 
        drives: initialDrives, 
        projects: [], 
        volunteers: [], 
        interns: [], 
        testimonials: [], 
        applications: [], 
        feedback: [],
        ngos: initialNGOs
      });
    }
  }, []);

  const saveData = (newData) => {
    localStorage.setItem('teamckb_data', JSON.stringify(newData));
  };

  const updateData = (type, action, item) => {
    let updatedList;
    const currentData = { drives, projects, volunteers, interns, testimonials, applications, feedback, ngos };
    
    if (action === 'add') {
      updatedList = [...currentData[type], { ...item, id: item.id || Date.now() }];
    } else if (action === 'update') {
      updatedList = currentData[type].map(i => i.id === item.id ? item : i);
    } else if (action === 'delete') {
      updatedList = currentData[type].filter(i => i.id !== item.id);
    }

    const stateSetters = {
      drives: setDrives,
      projects: setProjects,
      volunteers: setVolunteers,
      interns: setInterns,
      testimonials: setTestimonials,
      applications: setApplications,
      feedback: setFeedback,
      ngos: setNgos
    };

    stateSetters[type](updatedList);
    saveData({ ...currentData, [type]: updatedList });
  };

  return (
    <DataContext.Provider value={{
      drives, projects, volunteers, interns, testimonials, applications, feedback, ngos,
      updateData
    }}>
      {children}
    </DataContext.Provider>
  );
};

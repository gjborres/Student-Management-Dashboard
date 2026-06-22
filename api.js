
const mockStudentDb = [
    // {
    //     id: Date.now(),
    //     firstName: "Jejy",
    //     lastName: "Borres",
    //     email: "jejy.borres@kyut.com"
    // },
    // {
    //     id: Date.now() + 1,
    //     firstName: "Harry",
    //     lastName: "Potter",
    //     email: "harry.potter@kyut.com"
    // }
];

export function getStudentsAPI() {
    return mockStudentDb;
}



export function addStudentAPI(newStudentData) {
    const savedStudent = {
        id: Date.now(),
        firstName: newStudentData.firstName,
        lastName: newStudentData.lastName,
        email: newStudentData.email
    };

    mockStudentDb.push(savedStudent);
    return savedStudent;
}

// console.log("Initial student list:",
//      mockStudentDb);


// const newStudent = addStudentAPI({
//   firstName: "Luna",
//   lastName: "Lovegood",
//   email: "luna.lovegood@kyut.com"
// });

// console.log("New student added:", newStudent);



// console.log("Updated student list:", 
//     mockStudentDb);



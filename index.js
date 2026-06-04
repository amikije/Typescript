"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const student_model_1 = require("./models/student.model");
console.log((0, student_model_1.parseStudent)({
    id: "STU-001",
    name: "Hana",
}));
(0, student_model_1.parseStudent)({
    id: 42,
    name: "Test",
});

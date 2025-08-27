import React from 'react'
import { Exerice01 } from "./Component/Bai1/Exerice01";
import "./App.css";
import { Exersice02 } from "./Component/Bai2/Exersice02";
import { ChangeColor } from "./Component/Bai3/ChangeColor";
import { Exersice04 } from "./Component/Bai4/Exersice04";
import { Form } from "./Component/Bai5/Form";
import { CountText } from "./Component/Bai6/CountText";
import { Select } from "./Component/Bai7/Select";
import { CheckBox } from "./Component/Bai8/CheckBox";


export default function App() {
  return (
    <div>
        {/* Bai01  */}
    <Exerice01></Exerice01>
    {/* Bai02  */}
    <Exersice02></Exersice02>
    {/* Bai03 */}
    <ChangeColor></ChangeColor>
    {/* Bai04  */}
    <Exersice04></Exersice04>
    {/* Bai05 */}
    <Form></Form>
    {/* Bai06 */}
    <CountText></CountText>
    {/* Bai07 */}
    <Select></Select>
    {/* Bai08  */}
    <CheckBox></CheckBox>
    </div>
  )
}

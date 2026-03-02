import React, { useState } from 'react'
import { Button, Col, Row } from 'react-bootstrap'

function Speed() {
    const [distance,setDistance] = useState("")
    const [time,setTime] = useState("")
    const [speed,setSpeed] = useState("")
    const [result,setResult] = useState("")
    const calculate=()=>{
        const dis= Number(distance)
        const ti=Number(time)
        const sp=Number(speed)

        if(dis&&ti){
            const calspeed = dis/ti
            setResult(calspeed)
        }
        else if(ti&&sp){
            const calsdis = sp*ti
            setResult(calsdis)
        }
        else if(dis&&sp){
            const caltime = dis/sp
            setResult(caltime)
        }
    }
  return (
    <div>
      <Row>
        <Col></Col>
        <Col className='p-5 border mt-5 shadow'>
        <h3>Speed Calculator</h3>
        <input onChange={(e)=>setDistance(e.target.value)} placeholder='Distance' type="text" className='form-control'/>
        <input onChange={(e)=>setTime(e.target.value)} type="text" placeholder='Time' className='form-control my-2' />
        <input onChange={(e)=>setSpeed(e.target.value)} type="text" placeholder='Speed' className='form-control my-2' />
        <Button onClick={calculate} varient="primary">Calculate</Button>
        <h4>Result: {result}</h4>
        </Col>
        <Col></Col>
      </Row>
    </div>
  )
}

export default Speed

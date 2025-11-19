import { useRef } from 'react';
import React from "react";
import './search-bar.css'
import { Col, Form, FormGroup } from "reactstrap";

const SearchBar = () => {

    const locationRef = useRef(' ')
    const distanceRef = useRef(0)
    const maxGroupSizeRef = useRef(0)

    const SearchHandler = () =>{

        const location = locationRef.current.value
        const distance = distanceRef.current.value
        const maxGroupSize = maxGroupSizeRef.current.value

        if(location=='' || distance=='' || maxGroupSize==""){
            return alert("All feilds are required!");
        }
    }




    return  <Col lg='12'>
        <div className="search_bar">
            <Form className="d-flex align-items-ceneter gap-4">
                <FormGroup className="d-flex gap-3 form_group form_group-fast">
                    <span><i className="ri-map-pin-line"></i></span>
                    <div>
                        <h6>Location</h6>
                        <input type="text" placeholder="Where are you going ?"  ref={locationRef} />
                    </div>
                </FormGroup>
                <FormGroup className="d-flex gap-3 form_group form_group-fast">
                    <span><i className="ri-map-pin-time-line"></i></span>
                    <div>
                        <h6>Distance</h6>
                        <input type="text" placeholder="Distance k/m"  ref={distanceRef} />
                    </div>
                </FormGroup>                
                <FormGroup className="d-flex gap-3 form_group form_group-fast">
                    <span><i className="ri-group-line"></i></span>
                    <div>
                        <h6>Max People</h6>
                        <input type="text" placeholder="0"  ref={maxGroupSizeRef} />
                    </div>
                </FormGroup>

                <span className="search_icon" type='submit' onClick={SearchHandler}> 
                    <i className="ri-search-line"></i>
                </span>
            </Form>
        </div>
    </Col>
}

export default SearchBar;
import React from 'react'
import Nav from 'react-bootstrap/Nav';
import { Dropdown } from 'react-bootstrap';
import './style.css';

export function TabBar({ tabs, defaultKey }) {
  const visibleTabs = tabs.slice(0, 3);
  const hiddenTabs = tabs.slice(3);

  return (
    <Nav variant="underline" defaultActiveKey={defaultKey} className="w-100 container">
      <div className="d-none d-md-flex w-100">
        {tabs.map((item, index) => (
          <Nav.Item key={index}>
            <Nav.Link eventKey={item.key} href={item.href} onClick={(e) => { e.preventDefault(); item.onClick && item.onClick(); }}>
              {item.label}
            </Nav.Link>
          </Nav.Item>
        ))}
      </div>
      
      <div className="d-flex d-md-none w-100 align-items-center">
        {visibleTabs.map((item, index) => (
          <Nav.Item key={index}>
            <Nav.Link eventKey={item.key} href={item.href} onClick={(e) => { e.preventDefault(); item.onClick && item.onClick(); }}>
              {item.label}
            </Nav.Link>
          </Nav.Item>
        ))}
        
        {hiddenTabs.length > 0 && (
          <Dropdown>
            <Dropdown.Toggle variant="link" className="text-decoration-none p-2">
              ⋯
            </Dropdown.Toggle>
            <Dropdown.Menu>
              {hiddenTabs.map((item, index) => (
                <Dropdown.Item key={index} href={item.href} onClick={(e) => { e.preventDefault(); item.onClick && item.onClick(); }}>
                  {item.label}
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown>
        )}
      </div>
    </Nav>
  )
}





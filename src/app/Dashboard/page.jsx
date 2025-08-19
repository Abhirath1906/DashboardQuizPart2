"use client"
import Image from "next/image";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { UserOutlined, IdcardOutlined, SearchOutlined, DownloadOutlined } from "@ant-design/icons"
import { Layout, Input, Button, Avatar, Card, Typography, message, Divider, Space, Tag } from "antd";
import "../styles/global.css";

const { Header, Content } = Layout;
const { Text } = Typography;

export default function Home() {
    const [search, setSearch] = useState('');
    const [Show, setShow] = useState(false);

    useEffect(() => {
        message.success('Welcome to my profile');
    }, []);

    const handleSearch = () => {
        alert(search);
    };

    const download = () => {
        alert("you have been downloaded the profile picture")
    }
    const Save = () => {
        alert("Successfully saved comment")
    }
    const Delete = () => {
        alert("You cannot delete the comment")
    }



    return (
        <Layout>
            <Header className="layoutt">
                <h1 className="abby">ABHIRATH</h1>

                <div className="HM">
                    <Link href="/">Home</Link>
                    <Link href="/Menu">Menu</Link>
                    <Link href="/Dashboard">Dashboard</Link>
                </div>

                <div className="DivInput">
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="inputt"
                        placeholder="Type a text"
                    />
                    <Button onClick={handleSearch}>Enter</Button>
                </div>
            </Header>

            <Content style={{ position: "absolute", marginTop: "80px", marginLeft: "30px" }}>
                <div className="allDivContent" >
                    <div className="DivAvatar">
                        <Typography.Title style={{ fontSize: "20px" }}>
                            Profile
                        </Typography.Title>
                        <Avatar
                            shape="square"
                            size={300}
                            src={<Image src="/PIC.jpeg" width={250} height={250} />}
                        />
                        <Card style={{ height: "100px", border: "solid black 1px" }}>
                            <Typography.Title style={{ display: 'flex', justifyContent: "center", fontWeight: "bold" }}>
                                Abhirath
                            </Typography.Title>
                        </Card>
                        <Divider style={{ backgroundColor: "black" }} />
                        <Space style={{ display: "flex", justifyContent: "center" }}>
                            <Button onClick={() => setShow(true)} style={{ width: "100px" }} type="primary">View Profile</Button>
                            <Button onClick={() => setShow(false)} style={{ width: "100px" }} type="primary" danger>Close Profile</Button>
                        </Space>



                        {Show && (
                            <div>
                                <Card style={{ border: "solid black 1px" }}>

                                    <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
                                        <div>
                                            <IdcardOutlined style={{ display: "flex", justifyContent: 'center', fontSize: "40px" }} />
                                        </div>

                                        <div>
                                            <p>Name: Abhirath</p>
                                            <p>Age: 16</p>
                                            <p>Class: 11RPL</p>
                                            <Space>
                                                <Typography.Text>
                                                    Download Profile Picture:
                                                </Typography.Text>
                                                <Button onClick={download} type="primary" shape="round" icon={<DownloadOutlined />}></Button>
                                            </Space>
                                        </div>
                                    </div>
                                </Card>


                                <div style={{ display: "flex", justifyContent: "center", padding: "20px" }}>
                                    <Tag color="orange">Pending</Tag>
                                </div>

                                <div>
                                    <Space direction="horizontal">


                                        <Card style={{ border: "solid black 1px", backgroundColor: "#cddcf4" }}>
                                            <Typography.Text>Followers: 5M</Typography.Text>
                                        </Card>
                                        <Card style={{ border: "solid black 1px", backgroundColor: "#cddcf4" }}>
                                            <Typography.Text>Post: 500</Typography.Text>
                                        </Card>
                                        <Card style={{ border: "solid black 1px", backgroundColor: "#cddcf4" }}>
                                            <Typography.Text>Followed: 3</Typography.Text>
                                        </Card>
                                    </Space>


                                </div>
                                <div style={{marginTop:"10px"}}>
                                    Click this link to go to my web:
                                    <Button type="link" href="https://github.com/Abhirath1906/DashboardQuizPart2.git">Link</Button>
                                </div>

                            </div>

                        )}
                    </div>

                    <div className="DivAllDash" >
                        <Card className="cardd" >
                            <Typography>
                                <Tag style={{ marginBottom: "10px" }} color="blue">Active</Tag>
                                <p><UserOutlined style={{ fontSize: "30px" }} /><span style={{ fontWeight: "bold" }}>Full Name: </span> Abhirath</p>
                                <p><span style={{ fontWeight: "bold" }}>Student ID:</span> 2310456789</p>
                                <p><span style={{ fontWeight: "bold" }}>Current Semester:</span> 1</p>
                                <p><span style={{ fontWeight: "bold" }}>Sekolah:</span> SMK Tri Ratna</p>
                                <p><span style={{ fontWeight: "bold" }}>Jurusan:</span> Rekayasa Perangkat Lunak (RPL)</p>
                                <p><span style={{ fontWeight: "bold" }}>Tahun Masuk:</span> 2024</p>
                                <p><span style={{ fontWeight: "bold" }}>Tahun Ajaran:</span> 2024/2025</p>
                                <p><span style={{ fontWeight: "bold" }}>GPA:</span> 3.78.</p>
                                <p><span style={{ fontWeight: "bold" }}>Active Status:</span> Pelajar</p>
                                <Tag color="green">Completed</Tag>
                            </Typography>
                        </Card>


                        <Card style={{ marginTop: "30px", border: "solid black 1px", height: "210px" }}>
                            <Typography.Title>
                                Description Text:
                            </Typography.Title>
                            <Text copyable>We set off for Vinland, a land of dreams at the end of the world.<br />
                                A place where courage is tested, and true freedom awaits..</Text>
                        </Card>

                        <Card style={{ marginTop: "30px", border: "solid black 1px", }}>
                            <Typography.Title>
                                Comment the Profile:
                            </Typography.Title>

                            <Space direction="vertical">
                                <Text editable={{ tooltip: "Click to edit" }}>
                                    Comment 1
                                </Text>
                                <Text editable={{ tooltip: "Click to edit" }}>
                                    Comment 2
                                </Text>
                                <Text editable={{ tooltip: "Click to edit" }}>
                                    Comment 3
                                </Text>
                                <Space>
                                    <Button onClick={Save} ghost type="primary">Save</Button>
                                    <Button onClick={Delete} block type="primary">Delete</Button>
                                </Space>
                            </Space>


                        </Card>

                    </div>


                </div>
            </Content>
        </Layout>
    );
}

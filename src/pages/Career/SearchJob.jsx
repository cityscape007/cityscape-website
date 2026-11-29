/* eslint-disable import/order */
/* eslint-disable no-shadow */
/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable react/button-has-type */
/* eslint-disable arrow-body-style */
/* eslint-disable prettier/prettier */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */

import React from "react";
import {
  AiOutlineSearch,
  AiFillCloseCircle,
  AiOutlineHome,
} from "react-icons/ai";
import { GoLocation } from "react-icons/go";
import { sortby, level, type, JobsData } from "../../utils/constant";
import { BiTimeFive } from "react-icons/bi";
import { Box, Grid, Typography, Container, Button } from '@mui/material';


const SearchJob = () => {
  return (
    <Container sx={{ padding: (theme) => theme.spacing(10) }}>
      <div className="grid gap-9 bg-[#d4d7da] rounded-[10px] p-[1rem] md:p-[3rem] dark:bg-slate-700 ">
        <form action="">
          <div className="flex flex-wrap w-full justify-between items-center rounded-lg gap-[20px] bg-white p-5 shadow-lg shadow-grey-700 dark:bg-slate-600">
            <div className="flex flex-grow items-center ">
              <AiOutlineSearch className="icon mr-1 dark:invert" />
              <input
                className="bg-transparent w-full text-blue-600 focus:outline-none font-medium dark:text-white"
                placeholder="Search Job..."
                type="text"
              />
              <AiFillCloseCircle className="text-lg text-[#a5a6a6] hover:text-black hover:dark:invert" />
            </div>
            {/* <div className="flex flex-grow justify-between items-center">
              <AiOutlineHome className="icon mr-1 dark:invert" />
              <input
                className="bg-transparent w-full text-blue-600 focus:outline-none font-medium dark:text-white"
                placeholder="Search Company..."
                type="text"
              />
              <AiFillCloseCircle className="text-lg text-[#a5a6a6] hover:text-black hover:dark:invert" />
            </div>
            <div className="flex flex-grow justify-between items-center">
              <GoLocation className="icon mr-1 dark:invert" />
              <input
                className="bg-transparent w-full text-blue-600 focus:outline-none font-medium dark:text-white"
                placeholder="Search Location..."
                type="text"
              />
              <AiFillCloseCircle className="text-lg text-[#a5a6a6] hover:text-black hover:dark:invert" />
            </div> */}
            <button className="bg-[#2a68ff] flex-grow shrink text-white max-w-full p-3 px-10 rounded-[10px] w-30 hover:bg-blue-500 ">
              Search
            </button>
          </div>
        </form>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
          <div className="flex  items-center gap-4">
            <label
              htmlFor="relevance"
              className="font-semibold text-[#6f6f6f] dark:text-white"
            >
              Sort By:
            </label>
            <select
              className="outline-none bg-white rounded-md px-4 py-1 dark:bg-slate-600 dark:text-white "
              name=""
              id="relevance"
            >
              {sortby.map((options) => (
                <option className="" key={options.id} value={options.value}>
                  {options.value}
                </option>
              ))}
            </select>
          </div>
          <div className="flex  items-center gap-4">
            <label
              htmlFor="type"
              className="font-semibold text-[#6f6f6f] dark:text-white"
            >
              Type:
            </label>
            <select
              className="outline-none bg-white rounded-md px-4 py-1 dark:bg-slate-600 dark:text-white "
              name=""
              id="type"
            >
              {type.map((type) => (
                <option key={type.id} value={type.value}>
                  {type.value}
                </option>
              ))}
            </select>
          </div>
          <div className="flex  items-center gap-4">
            <label
              htmlFor="level"
              className="font-semibold text-[#6f6f6f] dark:text-white"
            >
              Level:
            </label>
            <select
              className="outline-none bg-white rounded-md px-4 py-1 dark:bg-slate-600 dark:text-white "
              name=""
              id="level"
            >
              {level.map((level) => (
                <option key={level.id} value={level.id}>
                  {level.value}
                </option>
              ))}
            </select>
          </div>
          <button className="hover:text-[#2a68ff] text-[#6f6f6f] text-md px-2 py-2 dark:text-white">
            Clear All
          </button>
        </div>
      </div>
      <div className="flex gap-10 justify-center flex-wrap items-center py-5 sm:py-10">
        {JobsData.slice(0, 8).map((job) => {
          return (
            <div key={job.id}
              className="flex-grow group flex flex-col justify-between h-[300px] w-[250px] p-3 md:p-[20px] mt-4 bg-white rounded-md shadow-lg shadow-gray-400 dark:hover:bg-blueColor hover:bg-[#2a68ff] dark:bg-slate-700 dark:shadow-none "
            >
              <div className="upperpart flex justify-between items-center">
                <div className="titlecountry flex-grow">
                  <p className="title font-bold group-hover:text-white text-xl dark:text-blueColor">
                    {job.title}
                  </p>
                  <p className="text-[#8b8b8b] group-hover:text-[#dadada] dark:text-slate-400 ">
                    {job.location}
                  </p>
                </div>
                <span className="mt-[-20px] text-[#8b8b8b] group-hover:text-[#dadada] dark:text-slate-300">
                  <BiTimeFive className="inline mb-0.5 mr-1" />
                  {job.time}
                </span>
              </div>
              <div className="lowerpart border-t-2 mt-4 group-hover:text-white ">
                <p className="mt-4 text-sm text-[#adaaaa] group-hover:text-white dark:text-slate-200">
                  {job.desc}
                </p>

              </div>
              <button className="border-[2px] font-medium rounded-[10px] block p-2 w-full dark:text-slate-100 dark:bg-blueColor dark:border-transparent dark:group-hover:border dark:group-hover:border-white dark:hover:text-blueColor dark:hover:bg-white hover:bg-white">
                Apply Now
              </button>
            </div>
          );
        })}
      </div>
    </Container>
  );
};

export default SearchJob;

import React from "react";
import { BsQuote } from "react-icons/bs"; // Importing a quote icon from react-icons/bs

const ReviewCard = ({ review }) => {
  const { userName, review: testimonial, user_photoURL } = review;
  return (
    <div>
      <div className="max-w-md mx-auto p-4">
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
          <div className="text-4xl text-cyan-600 mb-4">
            <BsQuote />
          </div>

          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            {testimonial}
          </p>

          <hr className="border-t-2 border-dashed border-gray-300 my-6" />

          <div className="flex items-center space-x-4">
            <div className="avatar">
              <div className="w-16 h-16 rounded-full bg-cyan-800">
                <img src={user_photoURL} alt="" />
              </div>
            </div>

            <div>
              <div className="text-xl font-semibold text-gray-800">
                {userName}
              </div>
              <div className="text-md text-gray-500">reviewerTitle</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;

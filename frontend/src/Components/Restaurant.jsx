import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  deleteRestaurant,
  analyzeReviews,
  getRestaurants,
} from "../redux/actions/restaurantAction";

const Restaurant = ({ restaurant }) => {
  const dispatch = useDispatch();
  const [showAI, setShowAI] = useState(false);

  const { isAuthenticated, user } = useSelector(
    (state) => state.user
  );

  // Delete Restaurant
  const handleDelete = async () => {
    if (!window.confirm("Delete this restaurant?")) return;

    try {
      await dispatch(deleteRestaurant(restaurant._id));
      alert("Restaurant deleted successfully");
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  // Analyze Reviews
  const handleAnalyze = async () => {
    try {
      const result = await dispatch(
        analyzeReviews(restaurant._id)
      );

      if (analyzeReviews.fulfilled.match(result)) {
        dispatch(getRestaurants());
        setShowAI(true);
        alert("AI Review Summary Generated Successfully!");
      } else {
        alert(result.payload || "AI analysis failed");
      }
    } catch (err) {
      console.error(err);
      alert("AI analysis failed");
    }
  };

  return (
    <div className="col-12 my-4">
      <div className="card restaurant-card shadow-sm p-3">

        {/* Restaurant Image */}
        <Link
          to={`/eats/stores/${restaurant._id}/menus`}
          className="restaurant-image-box"
        >
          <img
            className="restaurant-image"
            src={restaurant.images?.[0]?.url}
            alt={restaurant.name}
          />
        </Link>

        {/* Restaurant Details */}
        <div className="restaurant-content">

          <h3>{restaurant.name}</h3>

          <p className="rest_address">
            {restaurant.address}
          </p>

          <div className="ratings mb-3">

            <div className="rating-outer">
              <div
                className="rating-inner"
                style={{
                  width: `${(restaurant.ratings / 5) * 100}%`,
                }}
              ></div>
            </div>

            <span className="ms-2">
              ({restaurant.numOfReviews} Reviews)
            </span>

          </div>

          {/* Admin Buttons */}
          {isAuthenticated && user?.role === "admin" && (
            <div className="mb-3">

              <button
                className="btn btn-primary btn-sm me-2"
                onClick={handleAnalyze}
              >
                Analyze Reviews
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={handleDelete}
              >
                Delete
              </button>

            </div>
          )}

          {/* View Summary Button */}
          <button
            className="btn btn-success btn-sm"
            onClick={() => setShowAI(!showAI)}
          >
            {showAI
              ? "Hide Review Summary"
              : "View Review Summary"}
          </button>

          {/* AI Summary appears BELOW details */}
          {showAI && (
            <div className="ai-insights-box mt-3">

              {restaurant.reviewSentiment ? (
                <>
                  <div className="alert alert-success">
                    <strong>Overall Sentiment:</strong>{" "}
                    {restaurant.reviewSentiment}
                  </div>

                  <h5>Summary</h5>

                  <ul>
                    {(restaurant.reviewSummaryBullets || []).map(
                      (point, index) => (
                        <li key={index}>{point}</li>
                      )
                    )}
                  </ul>

                  <h5 className="mt-3">Top Mentions</h5>

                  <div>
                    {(restaurant.reviewTopMentions || []).map(
                      (item, index) => (
                        <span
                          key={index}
                          className="badge bg-primary me-2 mb-2"
                        >
                          #{item}
                        </span>
                      )
                    )}
                  </div>

                </>
              ) : (
                <div className="alert alert-warning">
                  <strong>No AI Review Summary Available.</strong>
                  <br />

                  {user?.role === "admin"
                    ? "Click Analyze Reviews to generate AI summary."
                    : "AI summary has not been generated yet."}
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default Restaurant;
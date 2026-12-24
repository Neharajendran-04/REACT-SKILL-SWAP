
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardSidebar from '../Components/DashboardSidebar'
import {
  getRequestsApi,
  getAllUsersApi,
  updateRequestApi,
  deleteRequestApi
} from '../services/apiServices'
import {
  FaTimes,
  FaTrash,
  FaCheck,
  FaExclamationCircle
} from 'react-icons/fa'

function Requests() {
  const userId = localStorage.getItem('userId')
  const navigate = useNavigate()

  const [requests, setRequests] = useState([])
  const [users, setUsers] = useState([])
  const [activeTab, setActiveTab] = useState('incoming')
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState(null)
  const [confirmation, setConfirmation] = useState(null)
  const [feedback, setFeedback] = useState(null)

  const avatarThemes = [
    'bg-[#D5E9E5] text-[#174C4F]',
    'bg-[#E58B73] text-white',
    'bg-[#F1EBDD] text-[#174C4F]'
  ]

  const getAllRequests = async () => {
    try {
      const response = await getRequestsApi()
      setRequests(response.data || [])
    } catch (error) {
      console.log('Unable to load requests', error)
    }
  }

  const getAllUsers = async () => {
    try {
      const response = await getAllUsersApi()
      setUsers(response.data || [])
    } catch (error) {
      console.log('Unable to load users', error)
    }
  }

  useEffect(() => {
    if (!userId) {
      navigate('/login')
      return
    }

    const fetchData = async () => {
      setLoading(true)
      await Promise.all([getAllRequests(), getAllUsers()])
      setLoading(false)
    }

    fetchData()
  }, [userId, navigate])

  const incomingRequests = requests.filter(
    request => String(request.toUserId) === String(userId)
  )

  const outgoingRequests = requests.filter(
    request => String(request.fromUserId) === String(userId)
  )

  const pendingCount = incomingRequests.filter(
    request => request.status === 'pending'
  ).length

  const handleRequestStatus = async (requestId, status) => {
    const request = requests.find(
      item => String(item.id) === String(requestId)
    )

    if (!request || request.status !== 'pending' || updatingId !== null) return

    try {
      setUpdatingId(requestId)

      await updateRequestApi(requestId, { status })

      setRequests(prevRequests =>
        prevRequests.map(request =>
          String(request.id) === String(requestId)
            ? { ...request, status }
            : request
        )
      )

      window.dispatchEvent(new Event('requestsUpdated'))

      setFeedback({
        title: status === 'accepted' ? 'Request accepted!' : 'Request declined',
        message: status === 'accepted'
          ? 'You have successfully accepted this skill swap request.'
          : 'This skill swap request has been declined.',
        type: status === 'accepted' ? 'success' : 'info'
      })
    } catch (error) {
      console.log('Unable to update request', error)

      setFeedback({
        title: 'Something went wrong',
        message: 'Unable to update the request. Please try again.',
        type: 'error'
      })
    } finally {
      setUpdatingId(null)
    }
  }

  const handleDeleteRequest = async requestId => {
    const request = requests.find(
      item => String(item.id) === String(requestId)
    )

    if (!request || updatingId !== null) return

    const isSentPending =
      String(request.fromUserId) === String(userId) &&
      request.status === 'pending'

    const isRejected = request.status === 'rejected'

    if (!isSentPending && !isRejected) return

    try {
      setUpdatingId(requestId)

      await deleteRequestApi(requestId)

      setRequests(prevRequests =>
        prevRequests.filter(
          request => String(request.id) !== String(requestId)
        )
      )

      window.dispatchEvent(new Event('requestsUpdated'))

      setFeedback({
        title: isSentPending ? 'Request cancelled!' : 'Request deleted!',
        message: isSentPending
          ? 'Your skill swap request has been cancelled successfully.'
          : 'The rejected request has been removed from your history.',
        type: 'success'
      })
    } catch (error) {
      console.log('Unable to delete request', error)

      setFeedback({
        title: 'Something went wrong',
        message: 'Unable to complete this action. Please try again.',
        type: 'error'
      })
    } finally {
      setUpdatingId(null)
    }
  }

  const openDeleteConfirmation = request => {
    const isSentPending =
      String(request.fromUserId) === String(userId) &&
      request.status === 'pending'

    setConfirmation({
      requestId: request.id,
      title: isSentPending ? 'Cancel this request?' : 'Delete this request?',
      message: isSentPending
        ? 'Are you sure you want to cancel this skill swap request?'
        : 'Are you sure you want to remove this rejected request from your history?',
      buttonText: isSentPending ? 'Yes, cancel' : 'Yes, delete',
      type: isSentPending ? 'cancel' : 'delete'
    })
  }

  const confirmDelete = () => {
    if (!confirmation) return

    const requestId = confirmation.requestId
    setConfirmation(null)
    handleDeleteRequest(requestId)
  }

  const getUserDetails = id => {
    return users.find(
      user => String(user.id) === String(id)
    )
  }

  const getInitials = name => {
    return name
      ?.split(' ')
      .map(word => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'U'
  }

  const getStatusStyle = status => {
    const styles = {
      pending: 'bg-[#FFF0D9] text-[#9A641C]',
      accepted: 'bg-[#DDEDE4] text-[#246345]',
      rejected: 'bg-[#F4D8CE] text-[#A94F3B]'
    }

    return styles[status] || 'bg-gray-100 text-gray-600'
  }

  const currentRequests =
    activeTab === 'incoming' ? incomingRequests : outgoingRequests

  if (loading) {
    return (
      <div className="flex min-h-screen bg-[#F9F7F2]">
        <DashboardSidebar />
       <main className="flex flex-1 items-center justify-center text-[#174C4F] font-semibold">
          Loading requests...
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-[#F9F7F2]">
      <DashboardSidebar />

      <main className="min-w-0 flex-1 max-[767px]:pb-28">
        <section className="min-h-screen bg-[#F9F7F2] py-8 max-[767px]:py-4">
          <div className="mx-auto w-[90%] max-w-[1140px] max-[991px]:w-[92%]">

            <div className="flex items-end justify-between border-b border-[#174C4F]/[0.12] pb-8 max-[767px]:items-start">
              <div>
                <p className="mb-2 text-[0.68rem] font-bold tracking-[1.2px] text-[#174C4F]/50">
                  SWAP REQUESTS
                </p>

                <h1 className="text-[clamp(2.2rem,4vw,3.5rem)] font-bold leading-[0.95] tracking-[-2px] text-[#174C4F]">
                  People want to
                  <br />
                  <span className="text-[#E58B73]">swap skills.</span>
                </h1>
              </div>

              <div className="flex h-[90px] w-[90px] shrink-0 flex-col items-center justify-center rounded-full bg-[#E58B73] text-[#174C4F] max-[767px]:h-[65px] max-[767px]:w-[65px]">
                <strong className="text-[1.8rem] leading-none max-[767px]:text-[1.3rem]">
                  {pendingCount}
                </strong>
                <span className="mt-1 text-[0.65rem] font-semibold">
                  pending
                </span>
              </div>
            </div>

            <div className="mt-8 mb-5 flex gap-6 border-b border-[#174C4F]/10">
              <button
                onClick={() => setActiveTab('incoming')}
                className={`relative border-0 bg-transparent pb-3 text-[0.78rem] font-semibold ${
                  activeTab === 'incoming'
                    ? 'text-[#174C4F]'
                    : 'text-[#174C4F]/50'
                }`}
              >
                Incoming
                <span className="ml-1.5 inline-flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#E58B73] px-1 text-[0.6rem] text-[#174C4F]">
                  {incomingRequests.length}
                </span>

                {activeTab === 'incoming' && (
                  <span className="absolute right-0 bottom-[-1px] left-0 h-0.5 bg-[#E58B73]" />
                )}
              </button>

              <button
                onClick={() => setActiveTab('sent')}
                className={`relative border-0 bg-transparent pb-3 text-[0.78rem] font-semibold ${
                  activeTab === 'sent'
                    ? 'text-[#174C4F]'
                    : 'text-[#174C4F]/50'
                }`}
              >
                Sent
                <span className="ml-1.5 inline-flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#F3E7D3] px-1 text-[0.6rem] text-[#174C4F]">
                  {outgoingRequests.length}
                </span>

                {activeTab === 'sent' && (
                  <span className="absolute right-0 bottom-[-1px] left-0 h-0.5 bg-[#E58B73]" />
                )}
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {currentRequests.length > 0 ? (
                currentRequests.map(request => {
                  const personId =
                    activeTab === 'incoming'
                      ? request.fromUserId
                      : request.toUserId

                  const person = getUserDetails(personId)
                  const initials = getInitials(person?.name)

                  const avatarTheme =
                    avatarThemes[
                      Math.abs(Number(person?.id) || 0) % avatarThemes.length
                    ]

                  const isProcessing = updatingId === request.id

                  return (
                    <div
                      key={request.id}
                      className="grid grid-cols-[1.2fr_1.5fr_auto] items-center gap-8 rounded-[9px] border border-[#174C4F]/10 bg-white px-6 py-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(23,76,79,0.07)] max-[991px]:grid-cols-2 max-[991px]:gap-5 max-[767px]:flex max-[767px]:flex-col max-[767px]:items-stretch max-[767px]:gap-5 max-[767px]:p-5"
                    >
                      <div className="flex items-center gap-3">
                        {person?.profileImage ? (
                          <img
                            src={person.profileImage}
                            alt={person.name || 'User profile'}
                            className="h-12 w-12 shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <div
                            className={`${avatarTheme} flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-[0.9rem] font-bold`}
                          >
                            {initials}
                          </div>
                        )}

                        <div>
                          <h2 className="text-[0.9rem] font-bold text-[#174C4F]">
                            {person?.name || 'Unknown user'}
                          </h2>

                          <p className="mt-1 text-[0.68rem] text-[#174C4F]/50">
                            {person?.location || person?.city || 'Location not provided'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-5 max-[767px]:justify-between">
                        <div className="flex min-w-[100px] flex-col gap-1">
                          <span className="text-[0.58rem] font-bold tracking-[0.7px] text-[#174C4F]/40">
                            {activeTab === 'incoming' ? 'THEY TEACH' : 'YOU OFFER'}
                          </span>

                          <strong className="text-[0.78rem] text-[#174C4F]">
                            {request.skillOffered}
                          </strong>
                        </div>

                        <div className="text-xl text-[#E58B73]">
                          ⇄
                        </div>

                        <div className="flex min-w-[100px] flex-col gap-1">
                          <span className="text-[0.58rem] font-bold tracking-[0.7px] text-[#174C4F]/40">
                            {activeTab === 'incoming' ? 'THEY WANT' : 'YOU WANT'}
                          </span>

                          <strong className="text-[0.78rem] text-[#174C4F]">
                            {request.skillWanted}
                          </strong>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 max-[991px]:col-span-full max-[767px]:w-full">
                        <span
                          className={`rounded-full px-3 py-1.5 text-[0.65rem] font-bold ${getStatusStyle(request.status)}`}
                        >
                          {request.status?.charAt(0).toUpperCase() + request.status?.slice(1)}
                        </span>

                        {activeTab === 'incoming' && request.status === 'pending' && (
                          <>
                            <button
                              disabled={updatingId !== null}
                              onClick={() => handleRequestStatus(request.id, 'accepted')}
                              className="rounded-md border border-[#174C4F] bg-[#174C4F] px-3 py-2 text-[0.7rem] font-semibold text-[#F9F7F2] transition-colors hover:border-[#E58B73] hover:bg-[#E58B73] hover:text-[#174C4F] disabled:cursor-not-allowed disabled:opacity-50 max-[767px]:flex-1"
                            >
                              {isProcessing ? 'Updating...' : 'Accept'}
                            </button>

                            <button
                              disabled={updatingId !== null}
                              onClick={() => handleRequestStatus(request.id, 'rejected')}
                              className="rounded-md border border-[#174C4F]/[0.15] bg-transparent px-3 py-2 text-[0.7rem] font-semibold text-[#174C4F]/65 transition-colors hover:border-[#E58B73] hover:text-[#174C4F] disabled:cursor-not-allowed disabled:opacity-50 max-[767px]:flex-1"
                            >
                              Decline
                            </button>
                          </>
                        )}

                        {activeTab === 'sent' && request.status === 'pending' && (
                          <button
                            disabled={updatingId !== null}
                            onClick={() => openDeleteConfirmation(request)}
                            className="flex items-center gap-2 rounded-md border border-[#174C4F]/[0.15] bg-transparent px-3 py-2 text-[0.7rem] font-semibold text-[#174C4F]/65 transition-colors hover:border-[#E58B73] hover:bg-[#E58B73] hover:text-[#174C4F] disabled:cursor-not-allowed disabled:opacity-50 max-[767px]:flex-1 max-[767px]:justify-center"
                          >
                            <FaTimes />
                            Cancel Request
                          </button>
                        )}

                        {request.status === 'rejected' && (
                          <button
                            disabled={updatingId !== null}
                            onClick={() => openDeleteConfirmation(request)}
                            className="flex items-center gap-2 rounded-md border border-[#174C4F]/[0.15] bg-transparent px-3 py-2 text-[0.7rem] font-semibold text-[#174C4F]/65 transition-colors hover:border-[#E58B73] hover:bg-[#E58B73] hover:text-[#174C4F] disabled:cursor-not-allowed disabled:opacity-50 max-[767px]:flex-1 max-[767px]:justify-center"
                          >
                            <FaTrash />
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className="rounded-[9px] border border-[#174C4F]/10 bg-white px-6 py-12 text-center">
                  <h2 className="mb-2 text-base font-bold text-[#174C4F]">
                    {activeTab === 'incoming'
                      ? 'No incoming requests yet'
                      : 'No sent requests yet'}
                  </h2>

                  <p className="text-sm text-[#174C4F]/50">
                    {activeTab === 'incoming'
                      ? 'When someone sends you a swap request, it will appear here.'
                      : 'Requests you send to other users will appear here.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {confirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102F30]/50 px-4 backdrop-blur-[3px]">
          <div className="w-full max-w-[400px] rounded-2xl bg-white p-7 text-center shadow-2xl">
            <div className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full ${
              confirmation.type === 'delete'
                ? 'bg-[#F4D8CE] text-[#A94F3B]'
                : 'bg-[#FFF0D9] text-[#9A641C]'
            }`}>
              {confirmation.type === 'delete'
                ? <FaTrash size={21} />
                : <FaTimes size={23} />}
            </div>

            <h2 className="mb-2 text-xl font-bold text-[#174C4F]">
              {confirmation.title}
            </h2>

            <p className="mb-7 text-sm leading-6 text-[#5C6666]">
              {confirmation.message}
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setConfirmation(null)}
                className="flex-1 rounded-lg border border-[#174C4F]/20 px-4 py-3 text-sm font-semibold text-[#174C4F] transition hover:bg-[#F9F7F2]"
              >
                Keep it
              </button>

              <button
                onClick={confirmDelete}
                className={`flex-1 rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  confirmation.type === 'delete'
                    ? 'bg-[#A94F3B] text-white hover:bg-[#8E4030]'
                    : 'bg-[#174C4F] text-white hover:bg-[#103A3C]'
                }`}
              >
                {confirmation.buttonText}
              </button>
            </div>
          </div>
        </div>
      )}

      {feedback && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#102F30]/50 px-4 backdrop-blur-[3px]">
          <div className="w-full max-w-[380px] rounded-2xl bg-white p-7 text-center shadow-2xl">
            <div className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full ${
              feedback.type === 'success'
                ? 'bg-[#DDEDE4] text-[#246345]'
                : feedback.type === 'error'
                  ? 'bg-[#F4D8CE] text-[#A94F3B]'
                  : 'bg-[#DCEBF0] text-[#28647A]'
            }`}>
              {feedback.type === 'success'
                ? <FaCheck size={23} />
                : <FaExclamationCircle size={23} />}
            </div>

            <h2 className="mb-2 text-xl font-bold text-[#174C4F]">
              {feedback.title}
            </h2>

            <p className="mb-7 text-sm leading-6 text-[#5C6666]">
              {feedback.message}
            </p>

            <button
              onClick={() => setFeedback(null)}
              className="w-full rounded-lg bg-[#174C4F] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#103A3C]"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Requests
